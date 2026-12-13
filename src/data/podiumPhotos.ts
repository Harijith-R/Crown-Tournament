import type { CategoryId } from '../types/tournament';

export interface PodiumPhotoEntry {
  id: string;
  categoryId: CategoryId;
  categoryLabel: string;
  categoryTextClass: string;
  placement: 'Champion' | 'Runner-Up';
  pairName: string;
  opponentName: string;
  scoreLabel: string;
  imageUrl: string;
  alt: string;
  objectPositionClass: string;
}

export interface FinalistCreditEntry {
  categoryId: CategoryId;
  categoryLabel: string;
  pairName: string;
  placement: 'Runner-Up';
  scoreLabel: string;
}

const rawBase = import.meta.env.BASE_URL || './';
const ASSET_BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

function assetUrl(filename: string): string {
  return `${ASSET_BASE}assets/aistudio/${filename}`;
}

export const PODIUM_PHOTOS: PodiumPhotoEntry[] = [
  {
    id: 'photo-blue-champion',
    categoryId: 'blue',
    categoryLabel: 'Blue Category',
    categoryTextClass: 'text-blue-400',
    placement: 'Champion',
    pairName: 'Rajiv / Nibin',
    opponentName: 'Anush / Ajmal',
    scoreLabel: '30 – 29',
    imageUrl: assetUrl('Blue_Champions_Nibin_and_Rajiv_286dee01.jpeg'),
    alt: 'Blue Category Champions Rajiv and Nibin holding their winners trophies at Muthooth Badminton Academy',
    objectPositionClass: 'object-top',
  },
  {
    id: 'photo-blue-runner-up',
    categoryId: 'blue',
    categoryLabel: 'Blue Category',
    categoryTextClass: 'text-blue-400',
    placement: 'Runner-Up',
    pairName: 'Anush / Ajmal',
    opponentName: 'Rajiv / Nibin',
    scoreLabel: '29 – 30',
    imageUrl: assetUrl('Blue_Runners_up_Anush_and_Ajmal_d0123a3d.jpeg'),
    alt: 'Blue Category Runners-Up Anush and Ajmal holding their finalists trophies',
    objectPositionClass: 'object-[50%_22%]',
  },
  {
    id: 'photo-orange-champion',
    categoryId: 'orange',
    categoryLabel: 'Orange Category',
    categoryTextClass: 'text-orange-400',
    placement: 'Champion',
    pairName: 'Ajas / Akash',
    opponentName: 'Alex / Sinoy',
    scoreLabel: '30 – 16',
    imageUrl: assetUrl('Orange_Winners_Ajas_Akash_ce0c9fc6.jpeg'),
    alt: 'Orange Category Champions Ajas and Akash holding their winners trophies',
    objectPositionClass: 'object-[50%_22%]',
  },
  {
    id: 'photo-yellow-champion',
    categoryId: 'yellow',
    categoryLabel: 'Yellow Category',
    categoryTextClass: 'text-yellow-300',
    placement: 'Champion',
    pairName: 'Jenson / Jolly',
    opponentName: 'Vishnu Krishnan / Jeevan',
    scoreLabel: '30 – 20',
    imageUrl: assetUrl('Yellow_Winners_Jenson_Jolly_6dd0678e.jpeg'),
    alt: 'Yellow Category Champions Jenson and Jolly celebrating with their winners trophies',
    objectPositionClass: 'object-[50%_24%]',
  },
];

export const CHAMPION_PHOTO_BY_CATEGORY: Partial<Record<CategoryId, PodiumPhotoEntry>> = {
  blue: PODIUM_PHOTOS[0],
  orange: PODIUM_PHOTOS[2],
  yellow: PODIUM_PHOTOS[3],
};

export const ADDITIONAL_FINALIST_CREDITS: FinalistCreditEntry[] = [
  {
    categoryId: 'orange',
    categoryLabel: 'Orange Runners-Up',
    pairName: 'Alex / Sinoy',
    placement: 'Runner-Up',
    scoreLabel: '16 – 30',
  },
  {
    categoryId: 'yellow',
    categoryLabel: 'Yellow Runners-Up',
    pairName: 'Vishnu Krishnan / Jeevan',
    placement: 'Runner-Up',
    scoreLabel: '20 – 30',
  },
];
