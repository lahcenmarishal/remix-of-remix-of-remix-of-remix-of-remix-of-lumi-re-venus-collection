import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Truck, CreditCard, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { listProducts } from '@/lib/products.functions';
import { getSiteData } from '@/lib/site.functions';
import { SiteShell } from '@/components/boutique/site-shell';
import { FeaturedCarousel } from '@/components/boutique/featured-carousel';
import { TestimonialGallery } from '@/components/boutique/testimonials';
import { SetGallery } from '@/components/boutique/set-gallery';
import { setCollections } from '@/data/set-editorial';
import { isSetProduct } from '@/lib/set-range';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Set & Shine — Ensembles de bagues & bracelets' },
    { name: 'description', content: 'Les ensembles de bagues et de bracelets Set & Shine : découvrez les associations en images et contactez la maison au Maroc.' },
    { property: 'og:title', content: 'Set & Shine — Ensembles de bagues & bracelets' },
    { property: 'og:description', content: 'Des bagues à accumuler, des bracelets à associer. Découvrez les ensembles Set & Shine.' },
    { property: 'og:site_name', content: 'Set & Shine' },
    { property: 'og:locale', content: 'fr_MA' },
    { property: 'og:url', content: 'https://setandshine.vercel.app/' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Set & Shine — Ensembles de bagues & bracelets' },
    { name: 'twitter:description', content: 'Découvrez nos ensembles de bagues et de bracelets en images.' },
  ], links: [{ rel: 'canonical', href: 'https://setandshine.vercel.app/' }] }),
  loader: async () => { const [products, site] = await Promise.all([listProducts(), getSiteData()]); return { products, site }; },
  errorComponent: () => <p style={{ padding: 40, textAlign: 'center' }}>Le site est momentanément indisponible. Veuillez réessayer.</p>,
  component: Home,
});

function Home() {
  const { products, site } = Route.useLoaderData();
  const featured = products.filter(p => p.featured && isSetProduct(p)).sort((a, b) => a.featuredOrder - b.featuredOrder).slice(0, 8);
  return <SiteShell products={products}>
    <section className="sets-hero" id="accueil"><img src={setCollections[1].image} width={720} height={720} alt="Ensemble de cinq bracelets dorés portés au poignet" fetchPriority="high"/>
      <div className="site-width sets-hero-content"><span className="eyebrow">LES ENSEMBLES · Set & Shine</span><h1>SET &amp; SHINE<span>Ensemble, tout simplement.</span></h1><p>Des bagues à accumuler.<br/>Des bracelets à associer.<br/>Un éclat qui n’appartient qu’à vous.</p><Button variant="couture" asChild><Link to="/boutique">DÉCOUVRIR LES ENSEMBLES <ArrowUpRight size={16}/></Link></Button></div><span className="sets-hero-index">01 / LES ENSEMBLES DE BRACELETS</span>
    </section>
    <section className="sets-collections site-width"><div className="sets-section-heading"><span className="eyebrow">DEUX UNIVERS, UNE SIGNATURE</span><h2>L’art de les associer</h2><p>Des détails qui se répondent. Des ensembles qui vous ressemblent.</p></div><div className="sets-collection-grid">{setCollections.map(cat => <Link key={cat.slug} to="/collections/$slug" params={{ slug: cat.slug }} className="sets-collection-link"><img src={cat.image} alt={cat.name} width={720} height={720} loading="lazy"/><div><h3>{cat.name}</h3><ArrowUpRight size={25}/></div><p>{cat.intro}</p></Link>)}</div></section>
    <section className="sets-selection site-width"><div className="sets-section-heading"><span className="eyebrow">À PORTER ENSEMBLE</span><h2>Les ensembles en images</h2></div><SetGallery products={products}/></section>

    {featured.length > 0 && <section className="collection site-width">
      <div className="section-top"><div><span className="eyebrow">NOTRE SÉLECTION</span><h2>Nos coups de cœur</h2><p>Une sélection de pièces choisies par la maison.</p></div><Button variant="coutureOutline" asChild><Link to="/boutique">VOIR TOUTE LA BOUTIQUE <ArrowUpRight size={12}/></Link></Button></div>
      <FeaturedCarousel products={featured}/>
    </section>}

    {site.testimonials.length > 0 && <section className="review-band site-width"><span className="eyebrow text-primary">LA PAROLE À NOS CLIENTES</span><h2>Avis clients</h2><p>Retours partagés par nos clientes.</p><TestimonialGallery items={site.testimonials}/></section>}

    <section className="trust-band"><div className="site-width trust-grid">
      <div className="trust-item"><Truck/><h3>Livraison gratuite</h3><p>Livraison offerte partout au Maroc, sans minimum d’achat.</p><Link className="couture-tool" to="/livraison">En savoir plus</Link></div>
      <div className="trust-item"><CreditCard/><h3>Paiement à la livraison</h3><p>Aucun paiement en ligne : vous réglez à la réception.</p><Link className="couture-tool" to="/conditions">Conditions de vente</Link></div>
      <div className="trust-item"><Headphones/><h3>Service client</h3><p>Une question ? Notre équipe vous répond sur WhatsApp.</p><Link className="couture-tool" to="/contact">Nous contacter</Link></div>
    </div></section>
  </SiteShell>;
}
