import type { World } from '../engine/types';

export const WORLDS: World[] = [
  {
    id: 'jujutsu-kaisen',
    name: 'Jujutsu Kaisen',
    genre: 'Anime Hành Động',
    description: 'Thế giới Jujutsu — nơi những lời nguyền và pháp sư chiến đấu để bảo vệ nhân loại.',
    illustration: 'jujutsu-kaisen',
    primaryBg: '#0A0A1A',
    accentColor: '#9B5DE5',
    powerSystem: 'Chakra & Jujutsu',
  },
  {
    id: 'naruto',
    name: 'Naruto',
    genre: 'Anime Shounen',
    description: 'Thế giới Ninja — nơi các nhẫn giả sử dụng chakra và thuật thức chiến đấu.',
    illustration: 'naruto',
    primaryBg: '#1A1A2E',
    accentColor: '#FF6B35',
    powerSystem: 'Chakra & Ninjutsu',
  },
];
