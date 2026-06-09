import { useState } from 'react';
import { useGameStore } from '../../state/gameStore';
import { WORLDS } from '../../data/worlds';
import WorldCard from '../world-select/WorldCard';
import Button from '../ui/Button';

export default function WorldSelectScreen() {
  const { setSelectedWorld, setScreen } = useGameStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = () => {
    const world = WORLDS.find((w) => w.id === selectedId);
    if (world) {
      setSelectedWorld(world);
      setScreen('character-select');
    }
  };

  const selectedWorld = WORLDS.find((w) => w.id === selectedId);

  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={() => setScreen('home')}
          className="text-mist hover:text-starlight transition-colors mb-4 flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-starlight mb-2">
          Chọn Thế Giới
        </h1>
        <p className="text-mist">Mỗi thế giới mang đến một trải nghiệm hoàn toàn khác.</p>
      </div>

      {/* World Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {WORLDS.map((world) => (
          <WorldCard
            key={world.id}
            world={world}
            selected={selectedId === world.id}
            onClick={() => setSelectedId(world.id)}
          />
        ))}
      </div>

      {/* Confirm Button */}
      {selectedId && (
        <div className="max-w-4xl mx-auto flex justify-center animate-slide-up">
          <Button onClick={handleSelect} size="lg">
            Khám Phá {selectedWorld?.name} →
          </Button>
        </div>
      )}

    </div>
  );
}
