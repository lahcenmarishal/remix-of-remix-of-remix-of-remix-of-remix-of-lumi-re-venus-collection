import { setCollections } from '@/data/set-editorial';

export type Category = { slug: string; name: string; intro: string; image: string; sortOrder: number };
export type Testimonial = { id: string; image: string; caption: string };
export type SiteData = { categories: Category[]; testimonials: Testimonial[]; content: Partial<Record<ContentKey, string>> };
export type ContentKey = 'brand_since' | 'brand_clients' | 'brand_intro' | 'about_story' | 'about_vision' | 'contact_whatsapp' | 'contact_hours';

export async function getSiteData(): Promise<SiteData> {
  return {
    categories: setCollections.map((category, index) => ({ ...category, sortOrder: index + 1 })),
    testimonials: [],
    content: {
      about_story: 'Set & Shine met à l’honneur les ensembles de bagues et de bracelets à porter ensemble ou selon vos envies.',
      about_vision: 'Des associations lumineuses, à choisir et porter à votre façon.',
    },
  };
}
