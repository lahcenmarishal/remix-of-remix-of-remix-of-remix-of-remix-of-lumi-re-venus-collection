const ringsButterfly = '/images/sets/bagues-papillons.webp';
const ringsGeometry = '/images/sets/bagues-geometriques.jpg';
const ringsCelestial = '/images/sets/bagues-celestes.webp';
const ringsPearls = '/images/sets/bagues-perles.webp';
const ringsRomantic = '/images/sets/bagues-romantiques.webp';
const braceletsEngraved = '/images/sets/bracelets-graves.png';
const braceletsSilver = '/images/sets/bracelets-argentes.jpg';
const braceletsGreen = '/images/sets/bracelets-verts.jpg';
const braceletsGold = '/images/sets/bracelets-dores.webp';
const braceletsCrystal = '/images/sets/bracelets-cristaux.png';
const ringsChainButterfly = '/images/sets/bagues-chaines-papillon.webp';
const braceletsBlue = '/images/sets/bracelets-bleus.jpg';
const ringsMultirangs = '/images/sets/bagues-multirangs.webp';
const braceletsEmerald = '/images/sets/bracelets-emeraude.webp';
const braceletsSunSapphire = '/images/sets/bracelets-soleil-saphir.jpg';
const braceletsMarble = '/images/sets/bracelets-marbre.webp';
const braceletsArrowQuartz = '/images/sets/bracelets-fleche-quartz.webp';
const ringsSnakesRed = '/images/sets/bagues-serpents-rouge.webp';
const ringsSnakesGreen = '/images/sets/bagues-serpents-vert.webp';
const ringsPearlCross = '/images/sets/bagues-perle-croisee.webp';
const ringsInfinityPearls = '/images/sets/bagues-infini-perles.webp';
const ringsMinimal = '/images/sets/bagues-minimalistes.webp';
const ringsGemsGreen = '/images/sets/bagues-gemmes-vert.webp';
const ringsGemsBlack = '/images/sets/bagues-gemmes-noir.webp';
import type { SetKind } from '@/lib/set-range';

export const setPhotos: { id: string; kind: SetKind; name: string; image: string }[] = [
  { id: 'graves', kind: 'bracelets', name: 'Lignes dorées', image: braceletsEngraved },
  { id: 'papillons', kind: 'bagues', name: 'Papillons & lumière', image: ringsButterfly },
  { id: 'argentes', kind: 'bracelets', name: 'Éclat argenté', image: braceletsSilver },
  { id: 'geometriques', kind: 'bagues', name: 'Lignes essentielles', image: ringsGeometry },
  { id: 'verts', kind: 'bracelets', name: 'Reflets verts', image: braceletsGreen },
  { id: 'celestes', kind: 'bagues', name: 'Lune & étoiles', image: ringsCelestial },
  { id: 'dores', kind: 'bracelets', name: 'Jeux de textures', image: braceletsGold },
  { id: 'perles', kind: 'bagues', name: 'Touches nacrées', image: ringsPearls },
  { id: 'cristaux', kind: 'bracelets', name: 'Éclats lumineux', image: braceletsCrystal },
  { id: 'romantiques', kind: 'bagues', name: 'Détails romantiques', image: ringsRomantic },
  { id: 'chaines-papillon', kind: 'bagues', name: 'Chaînes & papillon', image: ringsChainButterfly },
  { id: 'bleus', kind: 'bracelets', name: 'Éclats bleus', image: braceletsBlue },
  { id: 'multirangs', kind: 'bagues', name: 'Multirangs dorés', image: ringsMultirangs },
  { id: 'emeraude', kind: 'bracelets', name: 'Reflets émeraude', image: braceletsEmerald },
  { id: 'soleil-saphir', kind: 'bracelets', name: 'Soleil & cœur saphir', image: braceletsSunSapphire },
  { id: 'marbre', kind: 'bracelets', name: 'Triangles & marbre', image: braceletsMarble },
  { id: 'fleche-quartz', kind: 'bracelets', name: 'Flèche & quartz', image: braceletsArrowQuartz },
  { id: 'serpents-rouge', kind: 'bagues', name: 'Serpents & cœur (rouge)', image: ringsSnakesRed },
  { id: 'serpents-vert', kind: 'bagues', name: 'Serpents & cœur (vert)', image: ringsSnakesGreen },
  { id: 'perle-croisee', kind: 'bagues', name: 'Perle & croisée', image: ringsPearlCross },
  { id: 'infini-perles', kind: 'bagues', name: 'Infini & perles', image: ringsInfinityPearls },
  { id: 'minimalistes', kind: 'bagues', name: 'Minimalistes dorées', image: ringsMinimal },
  { id: 'gemmes-vert', kind: 'bagues', name: 'Gemmes & baguettes (vert)', image: ringsGemsGreen },
  { id: 'gemmes-noir', kind: 'bagues', name: 'Gemmes & baguettes (noir)', image: ringsGemsBlack },
];
export const setCollections = [
  { slug: 'bagues', name: 'Ensembles de bagues', intro: 'Des lignes fines, des motifs délicats. Vos bagues se portent ensemble.', image: ringsButterfly },
  { slug: 'bracelets', name: 'Ensembles de bracelets', intro: 'Joncs, chaînes et éclats : des associations qui habillent le poignet.', image: braceletsEngraved },
] as const;