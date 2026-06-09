export const INITIAL_STATS = {
  chiLuc: 150,
  hp: 1000,
  maxHp: 1000,
  tuoiTho: 100,
  tinhThan: 100,
  theLuc: 100,
  canhGioi: 'Tân Thủ',
};

export const CHARACTER_THEME_COLORS: Record<string, string> = {
  'naruto-uzumaki':   '#FFD700',
  'sasuke-uchiha':    '#6B21A8',
  'itachi-uchiha':    '#B91C1C',
  'satoru-gojo':      '#87CEEB',
  'yuji-itadori':     '#EC4899',
  'megumi-fushiguro': '#555555',
};

export const PLAYER_THEME_COLOR = '#9B5DE5';

export const RARITY_COLORS = {
  S: { border: 'border-rarity-s', bg: 'bg-gradient-s-rarity', text: 'text-rarity-s', label: 'SSR' },
  A: { border: 'border-rarity-a', bg: 'bg-gradient-a-rarity', text: 'text-rarity-a', label: 'SR' },
  B: { border: 'border-rarity-b', bg: 'bg-gradient-b-rarity', text: 'text-rarity-b', label: 'R' },
  C: { border: 'border-rarity-c', bg: 'bg-mist/20', text: 'text-rarity-c', label: 'N' },
} as const;

export const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
export const OPENROUTER_DEFAULT_MODEL = 'openrouter/owl-alpha';
