import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { listProducts } from '@/lib/products.functions';
import { SiteShell, PageHero } from '@/components/boutique/site-shell';
import { setCollections } from '@/data/set-editorial';

export const Route = createFileRoute('/collections/')({
  head: () => ({ meta: [
    { title: 'Collections — Ensembles de bagues & bracelets | Set & Shine' },
    { name: 'description', content: 'Deux univers Set & Shine : les ensembles de bagues et les ensembles de bracelets.' },
    { property: 'og:title', content: 'Les collections Set & Shine' },
    { property: 'og:description', content: 'Une collection pour chaque style.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  loader: async () => ({ products: await listProducts() }),
  component: Collections,
});

function Collections() {
  const { products } = Route.useLoaderData();
  return <SiteShell products={products}>
    <PageHero eyebrow="NOS COLLECTIONS" title="L’art de les associer" intro="Deux univers, une même envie de porter les bijoux ensemble."/>
    <section className="site-width collections-list">{setCollections.map((cat, i) => {
      return <Link key={cat.slug} to="/collections/$slug" params={{ slug: cat.slug }} className={`collection-row ${i % 2 ? 'reverse' : ''}`}>
        <img src={cat.image} alt={cat.name} loading="lazy"/>
        <div><span className="eyebrow">{String(i + 1).padStart(2, '0')} · LES ENSEMBLES</span><h2>{cat.name}</h2><p>{cat.intro}</p><span className="collection-cta">DÉCOUVRIR LA COLLECTION <ArrowUpRight size={14}/></span></div>
      </Link>;
    })}</section>
  </SiteShell>;
}
