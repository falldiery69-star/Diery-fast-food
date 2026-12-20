export type DrawerKind = 'carte' | 'contact' | null;

export interface StoryChapter {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  body: string;
  /** Scroll progress range [enterStart, peakStart, peakEnd, exitEnd] */
  range: [number, number, number, number];
  align: 'left' | 'right' | 'center' | 'bottom-left';
  isHero?: boolean;
  isFinale?: boolean;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'accueil',
    indexLabel: '01',
    kicker: 'Diery Fast Food',
    headline: 'Le burger qui met tout le monde d’accord.',
    body: 'Bienvenue chez Diery Fast Food. Une adresse moderne dédiée au plaisir simple d’un burger bien fait, généreux et préparé avec soin.',
    range: [0.0, 0.0, 0.14, 0.21],
    align: 'left',
    isHero: true,
  },
  {
    id: 'caractere',
    indexLabel: '02',
    kicker: '02 · L’envie',
    headline: 'Du goût. Du caractère.',
    body: 'Des couches généreuses, des ingrédients frais et une chaleur maîtrisée qui éveillent l’appétit dès le premier regard.',
    range: [0.19, 0.25, 0.35, 0.42],
    align: 'right',
  },
  {
    id: 'bouchee',
    indexLabel: '03',
    kicker: '03 · De plus près',
    headline: 'Une envie, une bouchée.',
    body: 'Pain doré, cœur fondant et textures franches. Rien de superflu, seulement ce qui fait vibrer le moment.',
    range: [0.40, 0.46, 0.56, 0.63],
    align: 'left',
  },
  {
    id: 'pause',
    indexLabel: '04',
    kicker: '04 · L’instant',
    headline: 'Faites une pause gourmande.',
    body: 'Accordez-vous un vrai moment de plaisir, chaleureux, franc et vivant, seul ou bien entouré.',
    range: [0.61, 0.67, 0.76, 0.83],
    align: 'bottom-left',
  },
  {
    id: 'regale',
    indexLabel: '05',
    kicker: 'Diery Fast Food',
    headline: 'On se régale ?',
    body: 'Tout est prêt pour votre prochaine pause burger.',
    range: [0.81, 0.87, 1.0, 1.0],
    align: 'center',
    isFinale: true,
  },
];
