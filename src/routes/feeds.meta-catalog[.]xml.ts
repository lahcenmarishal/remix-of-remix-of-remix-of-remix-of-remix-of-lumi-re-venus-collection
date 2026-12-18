import { createFileRoute } from '@tanstack/react-router';
import { generateMetaCatalog } from '@/lib/meta-catalog';

export const Route = createFileRoute('/feeds/meta-catalog.xml')({
  server: {
    handlers: {
      GET: async () => {
        try {
          const { getCatalogProducts } = await import('@/lib/catalog.server');
          const xml = generateMetaCatalog(await getCatalogProducts());
          return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } });
        } catch (e) {
          console.error('meta feed error', e);
          return new Response('<?xml version="1.0" encoding="UTF-8"?><error>Flux momentanément indisponible</error>', { status: 503, headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '300' } });
        }
      },
    },
  },
});
