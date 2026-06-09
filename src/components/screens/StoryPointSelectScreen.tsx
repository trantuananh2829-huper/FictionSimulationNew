import { useState, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';
import type { StoryPoint } from '../../engine/types';
import Button from '../ui/Button';

const CHARACTER_IMAGES: Record<string, string> = {
  'naruto-uzumaki':  '/resources/images/characters/naruto.jpeg',
  'sasuke-uchiha':   '/resources/images/characters/sasuke.jpeg',
  'itachi-uchiha':   '/resources/images/characters/itachi.jpeg',
  'satoru-gojo':     '/resources/images/characters/gojo.jpeg',
  'yuji-itadori':    '/resources/images/characters/itadori.jpeg',
  'megumi-fushiguro':'/resources/images/characters/megumi.jpeg',
};

export default function StoryPointSelectScreen() {
  const { selectedCharacter, updateStats, setStartingOption, setSelectedPower, setScreen } = useGameStore();
  const [selected, setSelected] = useState<StoryPoint | null>(null);

  // Guard — redirect if no character selected (use useEffect to avoid render-time setState)
  useEffect(() => {
    if (!selectedCharacter) setScreen('character-select');
  }, [selectedCharacter, setScreen]);

  if (!selectedCharacter) return null;

  const handleConfirm = () => {
    if (!selected) return;

    // Apply arc-specific stat overrides
    if (selected.arcStats) {
      updateStats(selected.arcStats);
    } else {
      updateStats(selectedCharacter.initialStats);
    }

    // Set power from canon character
    setSelectedPower(selectedCharacter.initialPower);

    // Encode story point into startingOption for the AI
    setStartingOption(
      `[STORY POINT] ${selectedCharacter.name} — ${selected.label}\n${selected.description}\n\nBắt đầu câu chuyện từ thời điểm này với một tình huống MỚI HOÀN TOÀN khác với canon.`
    );

    setScreen('story');
  };

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setScreen('character-select')}
          className="text-mist hover:text-starlight transition-colors mb-4 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-deep-indigo border-2 border-royal-gold/40 flex-shrink-0">
            {CHARACTER_IMAGES[selectedCharacter.id] ? (
              <img
                src={CHARACTER_IMAGES[selectedCharacter.id]}
                alt={selectedCharacter.name}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl">{selectedCharacter.icon}</div>
            )}
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-starlight">
              {selectedCharacter.name}
            </h1>
            <p className="text-royal-gold/80 text-sm">{selectedCharacter.title}</p>
          </div>
        </div>

        <p className="text-mist mb-8">
          Chọn <span className="text-royal-gold">thời điểm trong series</span> để bắt đầu câu chuyện.
          Câu chuyện sẽ lấy bối cảnh đó nhưng diễn ra theo hướng <span className="text-royal-gold">hoàn toàn mới</span>.
        </p>

        {/* Story points */}
        <div className="flex flex-col gap-4 mb-8">
          {selectedCharacter.storyPoints.map((sp) => {
            const isSelected = selected?.id === sp.id;
            return (
              <button
                key={sp.id}
                onClick={() => setSelected(sp)}
                className={`text-left p-5 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? 'border-royal-gold bg-royal-gold/5'
                    : 'border-white/10 hover:border-white/20 bg-midnight-purple/30'
                }`}
              >
                <h3 className="text-base font-heading font-bold text-starlight mb-1">{sp.label}</h3>
                <p className="text-mist/70 text-sm leading-relaxed mb-3">{sp.description}</p>

                {/* Arc stats preview */}
                {sp.arcStats && (
                  <div className="flex flex-wrap gap-3 text-xs">
                    {sp.arcStats.chiLuc !== undefined && (
                      <span className="text-power-orange">{sp.arcStats.chiLuc.toLocaleString()} CL</span>
                    )}
                    {sp.arcStats.hp !== undefined && (
                      <span className="text-hp-green">{sp.arcStats.hp.toLocaleString()} HP</span>
                    )}
                    {sp.arcStats.canhGioi && (
                      <span className="text-royal-gold/70">{sp.arcStats.canhGioi}</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="animate-slide-up">
            <div className="p-4 rounded-xl bg-deep-indigo/50 border border-white/10 mb-4">
              <p className="text-mist/60 text-xs">
                Lưu ý: AI sẽ tạo một câu chuyện hoàn toàn mới lấy bối cảnh từ thời điểm bạn chọn.
                Các nhân vật trong series vẫn tồn tại nhưng cốt truyện sẽ rẽ theo hướng khác hoàn toàn.
              </p>
            </div>
            <Button onClick={handleConfirm} size="lg" fullWidth>
              Bắt Đầu Câu Chuyện →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
