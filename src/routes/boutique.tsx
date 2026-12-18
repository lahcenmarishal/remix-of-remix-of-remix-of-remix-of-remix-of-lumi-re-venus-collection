import { createFileRoute } from '@tanstack/react-router';
import { listProducts } from '@/lib/products.functions';
import { SiteShell, PageHero } from '@/components/boutique/site-shell';
import { ProductCatalog } from '@/components/boutique/catalog';
import { SetGallery } from '@/components/boutique/set-gallery';
import { isSetProduct } from '@/lib/set-range';

export const Route = createFileRoute('/boutique')({
  head: () => ({ meta: [
    { title: 'Boutique — Ensembles de bagues & bracelets | Set & Shine' },
    { name: 'description', content: 'Découvrez les ensembles de bagues et de bracelets Set & Shine en images.' },
    { property: 'og:title', content: 'La boutique Set & Shine' },
    { property: 'og:description', content: 'Ensembles de bagues et de bracelets, au Maroc.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  loader: async () => ({ products: await listProducts() }),
  component: Shop,
});

function Shop() {
  const { products } = Route.useLoaderData();
  const sets = products.filter(isSetProduct);
  return <SiteShell products={products}>
    <PageHero eyebrow="LA BOUTIQUE" title="Les ensembles" intro="Bagues et bracelets. L’éclat se compose à plusieurs."/>
    <section className="collection site-width">{sets.length > 0 ? <ProductCatalog products={sets} categories={[...new Set(sets.map(p => p.category))]}/> : <SetGallery/>}</section>
  </SiteShell>;
}
