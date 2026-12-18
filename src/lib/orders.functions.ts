import { createServerFn } from '@tanstack/react-start';
import { getCatalogProducts } from '@/lib/catalog.server';
import { buildOrderPayload, orderSubmissionSchema } from './order-payload';
import { attemptOrderWrites } from './order-destinations';

const SHEETS_WEBHOOK = 'https://script.google.com/macros/s/AKfycbz4X7mGTM8YTJ2B0EcWOEm-diP5dXRMq79fQVXFiq4pfIIo9mujqeLbvTKzmdvsaiBb/exec';

export const submitOrder = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => orderSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const submission = buildOrderPayload(data, await getCatalogProducts(), crypto.randomUUID(), new Date().toISOString());
    try {
      const { sheetsSaved, databaseSaved } = await attemptOrderWrites(
        async () => {
          const response = await fetch(SHEETS_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission.payload),
            redirect: 'follow',
          });
          if (!response.ok) throw new Error('Google Sheets unavailable');
          const result: unknown = await response.json();
          if (typeof result !== 'object' || result === null || !('status' in result) || result.status !== 'success') {
            throw new Error('Google Sheets rejected the order');
          }
        },
        async () => {
          const { publicClient } = await import('./public-client.server');
          const { error } = await publicClient().from('orders').insert(submission.databaseOrder);
          if (error) throw error;
        },
      );

      if (!sheetsSaved) console.error('Google Sheets order submission failed; the order was saved in the site database.');
      if (!databaseSaved) console.error('Database order submission failed; the order was saved in Google Sheets.');
    } catch {
      console.error('Order submission failed in both destinations.');
      throw new Error('Votre demande n’a pas pu être enregistrée. Veuillez réessayer.');
    }
    return { reference: submission.reference, total: submission.total };
  });
