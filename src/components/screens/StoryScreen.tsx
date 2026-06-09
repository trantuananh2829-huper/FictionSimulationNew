import { useState, useRef, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';
import { callOpenRouter, parseAIResponse } from '../../engine/openrouter';
import { buildSystemPrompt } from '../../engine/prompts';
import type { StorySegment, CombatData } from '../../engine/types';
import StatsPanel from '../stats/StatsPanel';
import BattleScreen from './BattleScreen';
import Button from '../ui/Button';
import SaveLoadModal from '../ui/SaveLoadModal';
import { useAudio } from '../../hooks/useAudio';

export default function StoryScreen() {
  const store = useGameStore();
  const {
    selectedWorld, selectedPower, stats, statusEffects, inventory, weapons,
    currentChapter, conversationHistory, settings, selectedCharacter,
    addStorySegment, addConversation, incrementChapter, updateStats,
    setScreen, setCombatActive, isCombatActive, saveGame, addEffect,
  } = store;

  const [narrative, setNarrative] = useState('');
  const [choices, setChoices] = useState<Array<{ text: string; consequences: string }>>([]);
  const [statChanges, setStatChanges] = useState<StorySegment['statChanges']>(undefined);
  const [loading, setLoading] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [combatData, setCombatData] = useState<CombatData | undefined>(undefined);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showStats, setShowStats] = useState(true);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const storyEndRef = useRef<HTMLDivElement>(null);
  const { playSfx } = useAudio();

  const triggerAutoSave = () => {
    saveGame();
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const generateStory = async (userMessage: string) => {
    if (!selectedWorld || !selectedPower || !settings.apiKey) {
      setNarrative('Vui lòng cấu hình API Key trong cài đặt để bắt đầu câu chuyện.');
      return;
    }

    setLoading(true);
    try {
      const systemPrompt = buildSystemPrompt(
        selectedWorld, selectedPower, stats, statusEffects, inventory, currentChapter, selectedCharacter, weapons
      );

      const response = await callOpenRouter(
        settings.apiKey,
        systemPrompt,
        userMessage,
        conversationHistory,
        settings.model
      );
      const parsed = parseAIResponse(response) as Record<string, unknown> | null;

      if (!parsed) {
        setNarrative(response);
        setLoading(false);
        return;
      }

      const narrativeText = (parsed.narrative as string) || response;
      const choicesData = (parsed.choices as Array<{ text: string; consequences: string }>) || [];
      const changes = parsed.statChanges as StorySegment['statChanges'] | undefined;
      const combat = parsed.combatData as CombatData | undefined;
      const gameOver = parsed.isGameOver as boolean | undefined;

      setNarrative(narrativeText);
      setChoices(choicesData);
      setStatChanges(changes || undefined);
      setCombatData(combat || undefined);
      setIsGameOver(gameOver || false);

      // Activate battle overlay when combat data is present
      if (combat) {
        setCombatActive(true);
      }

      // Apply stat changes
      if (changes) {
        updateStats({
          chiLuc: stats.chiLuc + (changes.chiLuc || 0),
          hp: Math.min(stats.maxHp, Math.max(0, stats.hp + (changes.hp || 0))),
          tinhThan: Math.min(100, Math.max(0, stats.tinhThan + (changes.tinhThan || 0))),
          theLuc: Math.min(100, Math.max(0, stats.theLuc + (changes.theLuc || 0))),
        });
      }

      // Add new items
      if (changes?.newItems) {
        changes.newItems.forEach((itemName) => {
          store.addItem({
            id: `item-${Date.now()}-${Math.random()}`,
            name: itemName,
            description: '',
            icon: '',
            rarity: 'B',
          });
        });
      }

      if (changes?.newWeapons) {
        changes.newWeapons.forEach((w) => {
          store.addWeapon({
            id: `weapon-${Date.now()}-${Math.random()}`,
            name: w.name,
            description: w.specialAbility ?? '',
            icon: w.icon,
            rarity: w.rarity,
            dmgBonus: w.dmgBonus,
            specialAbility: w.specialAbility,
            isEquipped: false,
          });
        });
      }

      // Add debuffs
      if (changes?.newDebuffs) {
        changes.newDebuffs.forEach((debuffName) => {
          addEffect({
            id: `debuff-${Date.now()}-${Math.random()}`,
            name: debuffName,
            type: 'debuff',
            icon: '',
            description: debuffName,
            duration: 3,
          });
        });
      }

      // Add buffs
      if (changes?.newBuffs) {
        changes.newBuffs.forEach((buffName) => {
          addEffect({
            id: `buff-${Date.now()}-${Math.random()}`,
            name: buffName,
            type: 'buff',
            icon: '',
            description: buffName,
            duration: 3,
          });
        });
      }

      // Store segment
      addStorySegment({
        narrative: narrativeText,
        choices: choicesData,
        statChanges: changes,
        isCombat: !!combat,
        combatData: combat,
      });

      // Update conversation history
      addConversation({ role: 'user', content: userMessage });
      addConversation({ role: 'assistant', content: response });

      // Auto-save silently after each chapter
      saveGame();

    } catch (error) {
      setNarrative(`Lỗi: ${error instanceof Error ? error.message : 'Không thể kết nối AI'}`);
    } finally {
      setLoading(false);
    }
  };

  // Initial story generation
  useEffect(() => {
    if (!narrative && !loading) {
      const charName = selectedCharacter ? selectedCharacter.name : 'Loki';
      const startMsg = `Bắt đầu câu chuyện trong thế giới ${selectedWorld?.name}. ${store.startingOption || `${charName} xuất hiện tại một nơi lạ lẫm.`}`;
      generateStory(startMsg);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    storyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [narrative, choices]);

  const handleChoice = (choiceText: string) => {
    playSfx();
    incrementChapter();
    generateStory(choiceText);
    setCustomInput('');
  };

  const handleCustomChoice = () => {
    if (!customInput.trim()) return;
    handleChoice(customInput);
  };

  // Show battle screen if combat
  if (isCombatActive && combatData) {
    return <BattleScreen combatData={combatData} onEnd={() => setCombatActive(false)} />;
  }

  return (
    <div className="min-h-screen flex">
      {/* Main story area */}
      <div className={`flex-1 p-6 md:p-10 transition-all ${showStats ? 'mr-0 lg:mr-80' : ''}`}>
        <div className="max-w-3xl mx-auto">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setScreen('home')}
                className="text-mist hover:text-starlight transition-colors text-sm"
              >
                ← Thoát
              </button>
              <span className="text-mist/30">|</span>
              <span className="text-royal-gold font-mono text-sm">Chương {currentChapter}</span>
            </div>
            <div className="flex items-center gap-2">
              {/* Manual save button */}
              <button
                onClick={() => { playSfx(); triggerAutoSave(); }}
                disabled={loading}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-midnight-purple/50 border border-white/10 text-mist hover:text-royal-gold hover:border-royal-gold/40 transition-all disabled:opacity-40"
                title="Lưu nhanh"
              >
                Lưu nhanh
              </button>
              <button
                onClick={() => { playSfx(); setShowSaveModal(true); }}
                disabled={loading}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-midnight-purple/50 border border-white/10 text-mist hover:text-royal-gold hover:border-royal-gold/40 transition-all disabled:opacity-40"
                title="Quản lý lưu trình"
              >
                Lưu trình
              </button>
              <button
                onClick={() => setShowStats(!showStats)}
                className="lg:hidden text-mist hover:text-starlight transition-colors p-2 rounded-lg bg-midnight-purple/50 border border-white/10"
              >
                {showStats ? '' : ''}
              </button>
            </div>
          </div>

          {/* Auto-save toast */}
          {saveToast && (
            <div className="mb-4 py-2 px-4 rounded-lg bg-deep-indigo border border-royal-gold/20 text-royal-gold text-xs text-center animate-slide-up-sm">
              Đã lưu
            </div>
          )}

          {/* Narrative */}
          {narrative && (
            <div className="mb-8 animate-scale-in">
              <div className="bg-midnight-purple/30 border border-white/5 rounded-2xl p-6 md:p-8">
                <p className="text-starlight leading-relaxed text-base md:text-lg whitespace-pre-wrap">
                  {narrative}
                </p>
              </div>
            </div>
          )}

          {/* Stat changes */}
          {statChanges && (
            <div className="mb-6 animate-slide-up-sm">
              <div className="bg-deep-indigo/50 border border-white/5 rounded-xl p-4">
                <p className="text-mist text-xs font-medium tracking-wider uppercase mb-2">Thay Đổi</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  {statChanges.chiLuc !== 0 && statChanges.chiLuc !== undefined && (
                    <span className={statChanges.chiLuc > 0 ? 'text-hp-green' : 'text-hp-red'}>
                      Chiến lực: {statChanges.chiLuc > 0 ? '+' : ''}{statChanges.chiLuc}
                    </span>
                  )}
                  {statChanges.hp !== 0 && statChanges.hp !== undefined && (
                    <span className={statChanges.hp > 0 ? 'text-hp-green' : 'text-hp-red'}>
                      HP: {statChanges.hp > 0 ? '+' : ''}{statChanges.hp}
                    </span>
                  )}
                  {statChanges.tinhThan !== 0 && statChanges.tinhThan !== undefined && (
                    <span className={statChanges.tinhThan > 0 ? 'text-hp-green' : 'text-hp-red'}>
                      Tinh thần: {statChanges.tinhThan > 0 ? '+' : ''}{statChanges.tinhThan}
                    </span>
                  )}
                  {statChanges.newItems && statChanges.newItems.length > 0 && (
                    <span className="text-royal-gold">
                      Nhận: {statChanges.newItems.join(', ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Choices */}
          {!loading && !isGameOver && choices.length > 0 && (
            <div className="flex flex-col gap-3 mb-6">
              {choices.map((choice, i) => (
                <div key={i} className="animate-slide-up-sm">
                  <button
                    onClick={() => handleChoice(choice.text)}
                    className="w-full text-left p-4 rounded-xl border border-white/20 bg-transparent hover:border-royal-gold/60 hover:bg-royal-gold/5 transition-all duration-300 ease-out active:scale-[0.98] group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-royal-gold font-mono text-sm mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        {i + 1}.
                      </span>
                      <div className="flex-1">
                        <p className="text-starlight font-medium">{choice.text}</p>
                        {choice.consequences && (
                          <p className="text-mist/60 text-sm mt-1 italic">{choice.consequences}</p>
                        )}
                      </div>
                      <span className="text-mist/30 group-hover:text-royal-gold transition-colors">→</span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Custom input */}
          {!loading && !isGameOver && (
            <div className="flex gap-3 mb-8 animate-slide-up-sm">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomChoice()}
                placeholder="Nhập hành động tùy chỉnh..."
                className="flex-1 bg-midnight-purple/50 border border-white/10 rounded-xl px-4 py-3 text-starlight placeholder-mist/40 focus:outline-none focus:border-royal-gold transition-all duration-300 ease-out text-sm"
              />
              <Button onClick={handleCustomChoice} disabled={!customInput.trim()}>
                Gửi
              </Button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12 gap-3 animate-fade-in">
              <div className="w-10 h-10 border-2 border-royal-gold border-t-transparent rounded-full animate-spin" />
              <p className="text-mist text-sm animate-shimmer-glow">AI đang viết tiếp câu chuyện...</p>
            </div>
          )}

          {/* Game Over */}
          {isGameOver && (
            <div className="text-center py-8 animate-slide-up">
              <h2 className="text-4xl font-heading font-bold text-hp-red mb-4">GAME OVER</h2>
              <p className="text-mist mb-6">Câu chuyện đã kết thúc...</p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => { store.resetGame(); setScreen('world-select'); }}>
                   Bắt Đầu Lại
                </Button>
                <Button onClick={() => setScreen('home')} variant="secondary">
                   Về Trang Chủ
                </Button>
              </div>
            </div>
          )}

          <div ref={storyEndRef} />
        </div>
      </div>

      {/* Stats Panel - Desktop */}
      <div className="hidden lg:block fixed right-0 top-0 h-full w-80">
        <StatsPanel />
      </div>

      {/* Stats Panel - Mobile overlay */}
      {showStats && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-void-black/60" onClick={() => setShowStats(false)} />
          <div className="absolute right-0 top-0 h-full w-80">
            <StatsPanel onClose={() => setShowStats(false)} />
          </div>
        </div>
      )}

      {/* Save/Load modal */}
      <SaveLoadModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        mode="save"
      />
    </div>
  );
}
