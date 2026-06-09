import { useState, useMemo } from 'react';
import { useGameStore } from '../../state/gameStore';
import Button from '../ui/Button';
import SaveLoadModal from '../ui/SaveLoadModal';

function Particles({ count = 20 }: { count?: number }) {
  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() > 0.7 ? 2 : 1,
      duration: 5 + Math.random() * 5,
      delay: Math.random() * 4,
    })),
  [count]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className={`particle absolute rounded-full bg-royal-gold/30`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animation: `float-slow ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function HomeScreen() {
  const { setScreen, saves, resetGame } = useGameStore();
  const hasSaves = saves.length > 0;
  const [showLoadModal, setShowLoadModal] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/resources/images/mainmenubackground.jpeg)' }}
      />
      {/* Dark overlay so text is readable */}
      <div className="absolute inset-0 bg-void-black/60" />

      {/* Background gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-void-black/50 via-transparent to-void-black/30" />

      {/* Floating particles */}
      <Particles count={24} />

      {/* Title image */}
      <div className="relative mb-10 animate-fade-in">
        <img
          src="/resources/images/title.png"
          alt="Xuyên Không Sim"
          className="w-full max-w-sm md:max-w-md drop-shadow-[0_0_40px_rgba(255,183,3,0.25)]"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Buttons with staggered entrance */}
      <div className="relative flex flex-col gap-4 w-full max-w-xs">
        <div className="animate-slide-up">
          <Button
            onClick={() => {
              resetGame();
              setScreen('world-select');
            }}
            size="lg"
            fullWidth
          >
            Bắt Đầu Mới
          </Button>
        </div>

        {hasSaves && (
          <div className="relative animate-slide-up">
            <Button
              onClick={() => setShowLoadModal(true)}
              variant="secondary"
              size="lg"
              fullWidth
            >
              Tiếp Tục
            </Button>
            <span className="absolute -top-2 -right-2 bg-crimson text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {saves.length}
            </span>
          </div>
        )}

        <div className="animate-slide-up">
          <Button
            onClick={() => setScreen('settings')}
            variant="ghost"
            size="md"
            fullWidth
          >
            Cài Đặt
          </Button>
        </div>
      </div>

      {/* Load modal */}
      <SaveLoadModal
        isOpen={showLoadModal}
        onClose={() => setShowLoadModal(false)}
        mode="load"
      />
    </div>
  );
}
