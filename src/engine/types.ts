export type Rarity = 'S' | 'A' | 'B' | 'C';

export type Screen =
  | 'home'
  | 'world-select'
  | 'character-select'
  | 'character-create'
  | 'story-point-select'
  | 'starting-options'
  | 'power-select'
  | 'story'
  | 'battle'
  | 'game-over'
  | 'settings';

// ─── Stat allocation for character creation ───────────────────────────────────
export interface StatAllocation {
  sucManh: number;    // Sức Mạnh  → chiLuc, HP
  nangLuong: number;  // Năng Lượng (Chakra/Mana/Lời Nguyền) → power scaling
  tocDo: number;      // Tốc Độ   → agility, dodge
  phongThu: number;   // Phòng Thủ → damage reduction, maxHp
  tinhThan: number;   // Tinh Thần → mental, lifespan
}

// ─── Weapon ───────────────────────────────────────────────────────────────────
export interface Weapon {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: Rarity;
  dmgBonus: number;         // flat chiLuc bonus while equipped
  specialAbility?: string;  // e.g. "Tự phục hồi 5% HP mỗi lần tấn công"
  isEquipped: boolean;
}

// ─── Player stats ─────────────────────────────────────────────────────────────
export interface PlayerStats {
  chiLuc: number;      // Chiến lực (Combat Power)
  hp: number;          // HP (Sức khỏe)
  maxHp: number;
  tuoiTho: number;     // Tuổi thọ (Lifespan)
  tinhThan: number;    // Tinh thần (Mental)
  theLuc: number;      // Thể lực (Stamina)
  canhGioi: string;    // Cảnh giới (Realm)
  // Extended stats from allocation
  sucManh?: number;
  nangLuong?: number;
  tocDo?: number;
  phongThu?: number;
}

// ─── Story point for canon characters ────────────────────────────────────────
export interface StoryPoint {
  id: string;
  label: string;          // e.g. "Trước Chunin Exams"
  description: string;    // context summary
  arcStats?: Partial<PlayerStats>; // stat overrides for that arc
}

// ─── Canon character ──────────────────────────────────────────────────────────
export interface CanonCharacter {
  id: string;
  worldId: string;
  name: string;
  title: string;
  icon: string;
  description: string;
  personality: string;
  abilities: string;
  initialStats: PlayerStats;
  initialPower: {
    id: string;
    name: string;
    description: string;
    rarity: Rarity;
    debuffs?: string[];
  };
  storyPoints: StoryPoint[];  // selectable entry points in the original series
}

// ─── Status effect ────────────────────────────────────────────────────────────
export interface StatusEffect {
  id: string;
  name: string;
  type: 'buff' | 'debuff';
  icon: string;
  description: string;
  duration: number;
  statModifier?: Partial<Record<keyof PlayerStats, number>>;
}

// ─── Inventory item ───────────────────────────────────────────────────────────
export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: Rarity;
}

// ─── Power ────────────────────────────────────────────────────────────────────
export interface Power {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  debuffs?: string[];
}

// ─── World ────────────────────────────────────────────────────────────────────
export interface World {
  id: string;
  name: string;
  genre: string;
  description: string;
  illustration: string;
  primaryBg: string;
  accentColor: string;
  powerSystem: string;
}

// ─── Story ────────────────────────────────────────────────────────────────────
export interface Choice {
  text: string;
  consequences: string;
}

export interface StorySegment {
  narrative: string;
  choices: Choice[];
  statChanges?: {
    chiLuc?: number;
    hp?: number;
    tinhThan?: number;
    theLuc?: number;
    newItems?: string[];
    newDebuffs?: string[];
    newBuffs?: string[];
    newWeapons?: Array<{
      name: string;
      icon: string;
      rarity: Rarity;
      dmgBonus: number;
      specialAbility?: string;
    }>;
  };
  isCombat?: boolean;
  combatData?: CombatData;
}

export interface CombatData {
  enemyName: string;
  enemyChiLuc: number;
  enemyCanhGioi: string;
  enemyMaxHp: number;
  playerWinRate: number;
  narration: string;
}

// ─── Save data ────────────────────────────────────────────────────────────────
export interface SaveData {
  id: string;
  name: string;
  world: World;
  power: Power;
  stats: PlayerStats;
  statusEffects: StatusEffect[];
  inventory: InventoryItem[];
  weapons: Weapon[];
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  currentChapter: number;
  playTime: number;
  lastSaved: number;
  startingOption: string;
  canonCharacterId?: string;
  playerName: string;
}

// ─── Settings ─────────────────────────────────────────────────────────────────
export interface GameSettings {
  apiKey: string;
  model: string;
  textSpeed: number;
  bgmVolume: number;
  sfxVolume: number;
  muted: boolean;
}
