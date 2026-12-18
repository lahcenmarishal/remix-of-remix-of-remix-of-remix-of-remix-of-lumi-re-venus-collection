import { createFileRoute } from '@tanstack/react-router';
import { getLocalProducts } from '@/data/local-catalog';
import { generateMetaCatalog } from '@/lib/meta-catalog';

export const Route = createFileRoute('/feeds/meta-catalog.xml')({
  server: {
    handlers: {
      GET: async () => {
        try {
          const xml = generateMetaCatalog(getLocalProducts());
          return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } });
        } catch (e) {
          console.error('meta feed error', e);
          return new Response('<?xml version="1.0" encoding="UTF-8"?><error>Flux momentanément indisponible</error>', { status: 503, headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '300' } });
        }
      },
    },
  },
});
