import { setPhotos } from '@/data/set-editorial';

type SetDetail = { price: number; description: string; detail: string; cut: string; color: string; colorToken?: string; variantGroup?: string };

const snakes = { price: 99, cut: 'Serpents, baguettes et cœur facetté', variantGroup: 'bagues-serpents-coeur' };
const gems = { price: 89, cut: 'Pierres facettées et baguettes serties', variantGroup: 'bagues-gemmes-baguettes' };

const details: Record<string, SetDetail> = {
  graves: { price: 89, description: 'Un ensemble de bracelets dorés aux lignes gravées.', detail: 'Des bracelets aux motifs gravés et aux lignes complémentaires, réunis pour une composition lumineuse au poignet.', cut: 'Lignes et motifs gravés', color: 'Doré' },
  papillons: { price: 99, description: 'Des bagues aux motifs papillons pour une touche délicate.', detail: 'Une association de bagues aux détails inspirés des papillons. Les silhouettes se répondent pour composer un ensemble romantique.', cut: 'Motifs papillons', color: 'Doré' },
  argentes: { price: 89, description: 'Une association de bracelets à l’éclat argenté.', detail: 'Des bracelets de teinte argentée réunis dans une composition aux lignes variées, à porter ensemble pour un effet lumineux.', cut: 'Association de lignes fines et texturées', color: 'Argenté' },
  geometriques: { price: 79, description: 'Des bagues aux formes géométriques et aux lignes épurées.', detail: 'Un ensemble de bagues qui joue avec les formes et les volumes. Une composition graphique pour accompagner vos tenues du quotidien.', cut: 'Motifs géométriques', color: 'Doré' },
  verts: { price: 99, description: 'Des bracelets dorés rehaussés de détails verts.', detail: 'Une composition de bracelets associant des reflets dorés à des touches vertes. Les contrastes apportent du caractère à cet ensemble.', cut: 'Détails décoratifs verts', color: 'Doré et vert' },
  celestes: { price: 89, description: 'Des bagues inspirées de la lune et des étoiles.', detail: 'Une association de bagues aux motifs célestes, entre lunes et étoiles. Un ensemble poétique à composer comme sur la photographie.', cut: 'Motifs lune et étoiles', color: 'Doré' },
  dores: { price: 89, description: 'Un ensemble de bracelets dorés aux textures variées.', detail: 'Des bracelets de teinte dorée aux surfaces et aux lignes contrastées. Leur association crée une composition expressive au poignet.', cut: 'Textures et lignes variées', color: 'Doré' },
  perles: { price: 99, description: 'Des bagues dorées ornées de détails à l’aspect nacré.', detail: 'Une composition de bagues mêlant des lignes dorées à des détails clairs à l’aspect nacré. Une association douce et lumineuse.', cut: 'Détails décoratifs à l’aspect nacré', color: 'Doré et blanc nacré' },
  cristaux: { price: 99, description: 'Des bracelets aux détails brillants et lumineux.', detail: 'Un ensemble de bracelets aux ornements scintillants. Les détails lumineux ponctuent une composition à porter ensemble.', cut: 'Ornements brillants', color: 'Doré et reflets clairs' },
  romantiques: { price: 79, description: 'Un ensemble de bagues aux détails romantiques.', detail: 'Des bagues délicates réunies dans une association aux détails décoratifs romantiques. Un ensemble qui habille la main avec finesse.', cut: 'Motifs décoratifs romantiques', color: 'Doré' },
  'chaines-papillon': { price: 99, description: 'Un ensemble de bagues dorées entre chaînes, perles et papillon.', detail: 'Des bagues dorées qui mêlent maillons chaîne, touches nacrées et motif papillon ajouré. Une composition lumineuse à répartir sur toute la main.', cut: 'Chaînes, perles et papillon', color: 'Doré' },
  bleus: { price: 99, description: 'Un ensemble de bracelets dorés rehaussés de pierres bleues.', detail: 'Des bracelets dorés associant jonc fin, chaînes et cœur scintillant, ponctués de pierres bleues. Une composition élégante qui illumine le poignet.', cut: 'Jonc, chaînes et cœur scintillant', color: 'Doré et bleu' },
  multirangs: { price: 99, description: 'Un grand ensemble de bagues dorées aux formes variées.', detail: 'Une multitude de bagues dorées aux lignes variées : anneaux larges, spirales, cœur, infini et touches nacrées. De quoi composer chaque jour une association différente.', cut: 'Formes variées multirangs', color: 'Doré' },
  emeraude: { price: 99, description: 'Un ensemble de bracelets dorés aux pierres vertes éclatantes.', detail: 'Des bracelets dorés associant jonc fin, chaînes et cœur scintillant, rehaussés de pierres vertes. Une composition raffinée aux reflets émeraude.', cut: 'Jonc, chaînes et cœur scintillant', color: 'Doré et vert' },
  'soleil-saphir': { price: 99, description: 'Cinq bracelets dorés entre soleil, cœur et pierres bleu saphir.', detail: 'Un jonc soleil serti d’une pierre bleue, un jonc cœur facetté, un jonc anneau, un jonc ouvert, une chaîne à grosses mailles et un bracelet cœur ajouré de strass bleus. Une composition éclatante pour le poignet.', cut: 'Soleil, cœur facetté, anneau et grosses mailles', color: 'Doré et bleu saphir' },
  marbre: { price: 79, description: 'Quatre bracelets dorés aux formes graphiques et pierres effet marbre.', detail: 'Une chaîne nid d’abeille, une chaîne triangle ajouré, un jonc ouvert orné de deux triangles effet marbre blanc et un jonc nœud. Un ensemble moderne et délicat.', cut: 'Nid d’abeille, triangles et nœud', color: 'Doré et blanc marbré' },
  'fleche-quartz': { price: 89, description: 'Un ensemble de joncs et chaînes dorés entre flèche, gouttes et quartz.', detail: 'Des joncs ornés de gouttes translucides, d’une flèche et d’un triangle pavés de strass, associés à des chaînes fines aux éclats de quartz, chevron, médaillon étoilé et perles dorées.', cut: 'Flèche, gouttes, chevron et médaillon', color: 'Doré et cristal rosé' },
  'serpents-rouge': { ...snakes, description: 'Des bagues dorées entre serpents et pierres rouges, coloris rouge.', detail: 'Deux bagues serpent ciselées, une bague double serpent aux yeux rouges, une bague sertie de baguettes, une bague zigzag et une bague cœur facetté rouge. Un ensemble audacieux, également disponible en vert.', color: 'Doré et rouge', colorToken: 'rouge' },
  'serpents-vert': { ...snakes, description: 'Des bagues dorées entre serpents et pierres vertes, coloris vert.', detail: 'Deux bagues serpent ciselées, une bague double serpent aux yeux verts, une bague sertie de baguettes, une bague zigzag et une bague cœur facetté vert. Un ensemble audacieux, également disponible en rouge.', color: 'Doré et vert', colorToken: 'vert' },
  'perle-croisee': { price: 79, description: 'Un ensemble de bagues dorées fines, croisées et ornées d’une perle.', detail: 'Des anneaux fins, une bague croisée, une bague maillons, des bagues torsadées, des vagues, un nœud et une bague perle nacrée. Une association légère à répartir sur toute la main.', cut: 'Croisée, maillons, vagues, nœud et perle', color: 'Doré et blanc nacré' },
  'infini-perles': { price: 89, description: 'Un ensemble de bagues dorées entre infini, vague et perles nacrées.', detail: 'Une bague infini, une bague vague, deux bagues ouvertes à perle nacrée, des anneaux torsadés, une bague maillons et une double bague lisse. Une composition douce et lumineuse.', cut: 'Infini, vague, torsades et perles', color: 'Doré et blanc nacré' },
  minimalistes: { price: 79, description: 'Des bagues dorées minimalistes aux lignes larges et fines.', detail: 'Des bagues larges et lisses, des bagues ouvertes à boules dorées et une triple bague fine. Un ensemble épuré pour un style moderne au quotidien.', cut: 'Anneaux larges, boules et lignes fines', color: 'Doré' },
  'gemmes-vert': { ...gems, description: 'Des bagues dorées serties de pierres vertes facettées, coloris vert.', detail: 'Une bague ovale, une bague octogonale, une bague sertie de baguettes et deux bagues fines aux petites pierres et strass. Un ensemble raffiné, également disponible en noir.', color: 'Doré et vert', colorToken: 'vert' },
  'gemmes-noir': { ...gems, description: 'Des bagues dorées serties de pierres noires facettées, coloris noir.', detail: 'Une bague ovale, une bague octogonale, une bague sertie de baguettes et deux bagues fines aux petites pierres et strass. Un ensemble raffiné, également disponible en vert.', color: 'Doré et noir', colorToken: 'noire' },
};

export const jewelryMaterial = 'Alliage';
export const jewelryCareAdvice = 'Pour préserver l’éclat de votre bijou, évitez tout contact avec l’eau, le parfum et l’humidité. À conserver au sec.';

/** One-time catalog import; never seeded from a page or a server action. */
export const setProductRows = setPhotos.map((photo, index) => {
  const info = details[photo.id];
  if (!info) throw new Error(`Informations manquantes : ${photo.id}`);
  return {
    id: `ensemble-${photo.kind}-${photo.id}`, sku: `JJ-${photo.kind === 'bagues' ? 'BG' : 'BR'}-${String(index + 1).padStart(3, '0')}`,
    name: `Ensemble de ${photo.kind} — ${photo.name}`, category: photo.kind === 'bagues' ? 'Bagues' : 'Bracelets',
    price: info.price, description: info.description,
    detail: `${info.detail} L’ensemble correspond à la photographie. Conseil d’entretien : ${jewelryCareAdvice}`,
    material: jewelryMaterial, cut: info.cut, color: info.color,
    color_token: info.colorToken ?? 'noire', variant_group: info.variantGroup ?? '', images: [photo.image], sizes: ['Unique'], active: true, available: true,
    label: '', sort_order: index + 1, featured: index < 8, featured_order: index + 1, stock: null,
  };
});