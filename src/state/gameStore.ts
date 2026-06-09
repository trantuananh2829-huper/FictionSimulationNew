import { create } from 'zustand';
import type { Screen, PlayerStats, StatusEffect, InventoryItem, Power, World, StorySegment, GameSettings, SaveData, CanonCharacter, Weapon, StatAllocation } from '../engine/types';
import { INITIAL_STATS } from '../data/constants';

interface GameState {
  // Navigation
  screen: Screen;
  setScreen: (screen: Screen) => void;

  // Player
  playerName: string;
  setPlayerName: (name: string) => void;

  // Canon character
  selectedCharacter: CanonCharacter | null;
  setSelectedCharacter: (character: CanonCharacter | null) => void;

  // Custom character build (stat allocation)
  customBuild: StatAllocation | null;
  setCustomBuild: (build: StatAllocation | null) => void;

  // Weapon storage
  weapons: Weapon[];
  addWeapon: (weapon: Weapon) => void;
  equipWeapon: (weaponId: string) => void;
  unequipWeapon: (weaponId: string) => void;

  // World & Power
  selectedWorld: World | null;
  selectedPower: Power | null;
  startingOption: string;
  setSelectedWorld: (world: World) => void;
  setSelectedPower: (power: Power) => void;
  setStartingOption: (option: string) => void;

  // Stats
  stats: PlayerStats;
  updateStats: (changes: Partial<PlayerStats>) => void;

  // Status Effects
  statusEffects: StatusEffect[];
  addEffect: (effect: StatusEffect) => void;
  removeEffect: (id: string) => void;

  // Inventory
  inventory: InventoryItem[];
  addItem: (item: InventoryItem) => void;

  // Story
  currentChapter: number;
  storySegments: StorySegment[];
  addStorySegment: (segment: StorySegment) => void;
  incrementChapter: () => void;

  // Combat
  isCombatActive: boolean;
  setCombatActive: (active: boolean) => void;

  // Conversation
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  addConversation: (entry: { role: 'user' | 'assistant'; content: string }) => void;
  clearConversation: () => void;

  // Settings
  settings: GameSettings;
  updateSettings: (settings: Partial<GameSettings>) => void;

  // Saves
  saves: SaveData[];
  currentSaveId: string | null;
  saveGame: (name?: string) => void;
  loadGame: (saveId: string) => void;
  deleteSave: (saveId: string) => void;

  // Play time tracking
  sessionStartTime: number;
  getTotalPlayTime: () => number;
  // Reset
  resetGame: () => void;
}

const STORAGE_KEY = 'xuyen-khong-saves';
const SETTINGS_KEY = 'xuyen-khong-settings';
const MAX_SAVES = 5;

function loadSaves(): SaveData[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

function saveSavesToStorage(saves: SaveData[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
}

function loadSettings(): GameSettings {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : { apiKey: '', model: 'openrouter/owl-alpha', textSpeed: 50, bgmVolume: 70, sfxVolume: 70, muted: false };
  } catch { return { apiKey: '', model: 'openrouter/owl-alpha', textSpeed: 50, bgmVolume: 70, sfxVolume: 70, muted: false }; }
}

function saveSettingsToStorage(settings: GameSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export const useGameStore = create<GameState>((set) => ({
  screen: 'home',
  setScreen: (screen) => set({ screen }),

  playerName: 'Loki',
  setPlayerName: (name) => set({ playerName: name }),

  selectedCharacter: null,
  setSelectedCharacter: (character) => set({ selectedCharacter: character }),

  customBuild: null,
  setCustomBuild: (build) => set({ customBuild: build }),

  weapons: [],
  addWeapon: (weapon) => set((state) => ({ weapons: [...state.weapons, weapon] })),
  equipWeapon: (weaponId) => set((state) => ({
    weapons: state.weapons.map((w) => ({ ...w, isEquipped: w.id === weaponId ? true : w.isEquipped })),
  })),
  unequipWeapon: (weaponId) => set((state) => ({
    weapons: state.weapons.map((w) => w.id === weaponId ? { ...w, isEquipped: false } : w),
  })),

  selectedWorld: null,
  selectedPower: null,
  startingOption: '',
  setSelectedWorld: (world) => set({ selectedWorld: world }),
  setSelectedPower: (power) => set({ selectedPower: power }),
  setStartingOption: (option) => set({ startingOption: option }),

  stats: { ...INITIAL_STATS },
  updateStats: (changes) => set((state) => ({
    stats: { ...state.stats, ...changes },
  })),

  statusEffects: [],
  addEffect: (effect) => set((state) => ({
    statusEffects: [...state.statusEffects, effect],
  })),
  removeEffect: (id) => set((state) => ({
    statusEffects: state.statusEffects.filter((e) => e.id !== id),
  })),

  inventory: [],
  addItem: (item) => set((state) => ({
    inventory: [...state.inventory, item],
  })),

  currentChapter: 1,
  storySegments: [],
  addStorySegment: (segment) => set((state) => ({
    storySegments: [...state.storySegments, segment],
  })),
  incrementChapter: () => set((state) => ({
    currentChapter: state.currentChapter + 1,
  })),

  isCombatActive: false,
  setCombatActive: (active) => set({ isCombatActive: active }),

  conversationHistory: [],
  addConversation: (entry) => set((state) => ({
    conversationHistory: [...state.conversationHistory, entry],
  })),
  clearConversation: () => set({ conversationHistory: [] }),

  settings: loadSettings(),
  updateSettings: (newSettings) => set((state) => {
    const updated = { ...state.settings, ...newSettings };
    saveSettingsToStorage(updated);
    return { settings: updated };
  }),

  saves: loadSaves(),
  currentSaveId: null,
  sessionStartTime: Date.now(),
  getTotalPlayTime: () => {
    // exposed as a getter via get() — handled below via closure trick
    return 0;
  },
  saveGame: (name?: string) => set((state) => {
    if (!state.selectedWorld || !state.selectedPower) return state;

    const sessionElapsed = Math.floor((Date.now() - state.sessionStartTime) / 1000);
    const existingSave = state.saves.find((s) => s.id === state.currentSaveId);
    const accumulatedPlayTime = existingSave ? existingSave.playTime : 0;
    const totalPlayTime = accumulatedPlayTime + sessionElapsed;

    const saveName = name || `${state.selectedWorld.name} — Chương ${state.currentChapter}`;

    const save: SaveData = {
      id: state.currentSaveId || `save-${Date.now()}`,
      name: saveName,
      world: state.selectedWorld,
      power: state.selectedPower,
      stats: state.stats,
      statusEffects: state.statusEffects,
      inventory: state.inventory,
      weapons: state.weapons,
      conversationHistory: state.conversationHistory,
      currentChapter: state.currentChapter,
      playTime: totalPlayTime,
      lastSaved: Date.now(),
      startingOption: state.startingOption,
      canonCharacterId: state.selectedCharacter?.id,
      playerName: state.playerName,
    };

    let saves: SaveData[];
    if (state.currentSaveId) {
      // Overwrite existing save slot
      saves = state.saves.map((s) => s.id === state.currentSaveId ? save : s);
    } else if (state.saves.length >= MAX_SAVES) {
      // Replace the oldest auto-save (lowest lastSaved)
      const sorted = [...state.saves].sort((a, b) => a.lastSaved - b.lastSaved);
      saves = state.saves.map((s) => s.id === sorted[0].id ? save : s);
    } else {
      saves = [...state.saves, save];
    }

    saveSavesToStorage(saves);
    return { saves, currentSaveId: save.id, sessionStartTime: Date.now() };
  }),
  loadGame: (saveId) => set((state) => {
    const save = state.saves.find((s) => s.id === saveId);
    if (!save) return state;
    // Restore canon character reference if needed
    let canonCharacter: CanonCharacter | null = null;
    if (save.canonCharacterId) {
      // We'll resolve this lazily in the component; store the id via playerName fallback
      canonCharacter = null; // resolved in CharacterSelectScreen via CANON_CHARACTERS lookup
    }
    return {
      currentSaveId: save.id,
      selectedWorld: save.world,
      selectedPower: save.power,
      stats: save.stats,
      statusEffects: save.statusEffects,
      inventory: save.inventory,
      weapons: save.weapons ?? [],
      conversationHistory: save.conversationHistory,
      currentChapter: save.currentChapter,
      startingOption: save.startingOption,
      playerName: save.playerName ?? 'Loki',
      selectedCharacter: canonCharacter,
      storySegments: [],
      sessionStartTime: Date.now(),
      screen: 'story' as Screen,
    };
  }),
  deleteSave: (saveId) => set((state) => {
    const saves = state.saves.filter((s) => s.id !== saveId);
    saveSavesToStorage(saves);
    return { saves, currentSaveId: state.currentSaveId === saveId ? null : state.currentSaveId };
  }),

  resetGame: () => set({
    screen: 'home',
    selectedWorld: null,
    selectedPower: null,
    selectedCharacter: null,
    customBuild: null,
    playerName: 'Loki',
    startingOption: '',
    stats: { ...INITIAL_STATS },
    statusEffects: [],
    inventory: [],
    weapons: [],
    currentChapter: 1,
    storySegments: [],
    conversationHistory: [],
    currentSaveId: null,
    isCombatActive: false,
    sessionStartTime: Date.now(),
  }),
}));
