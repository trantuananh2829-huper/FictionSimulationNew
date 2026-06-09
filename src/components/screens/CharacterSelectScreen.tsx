import { useState, useCallback, useRef, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';
import { CANON_CHARACTERS } from '../../data/canonCharacters';
import type { CanonCharacter } from '../../engine/types';
import { RARITY_COLORS, PLAYER_THEME_COLOR } from '../../data/constants';

const CHARACTER_IMAGES: Record<string, string> = {
  'naruto-uzumaki':   '/resources/images/characters/naruto.jpeg',
  'sasuke-uchiha':    '/resources/images/characters/sasuke.jpeg',
  'itachi-uchiha':    '/resources/images/characters/itachi.jpeg',
  'satoru-gojo':      '/resources/images/characters/gojo.jpeg',
  'yuji-itadori':     '/resources/images/characters/itadori.jpeg',
  'megumi-fushiguro': '/resources/images/characters/megumi.jpeg',
};

const CHARACTER_CARD_COLORS: Record<string, { border: string; bg: string; glow: string; glowColor: string }> = {
  'satoru-gojo':      { border: 'border-character-gojo',    bg: 'bg-character-gojo/5',     glow: 'rgba(135,206,235,0.15)', glowColor: '#87CEEB' },
  'yuji-itadori':     { border: 'border-character-itadori',  bg: 'bg-character-itadori/5',  glow: 'rgba(236,72,153,0.15)', glowColor: '#EC4899' },
  'megumi-fushiguro': { border: 'border-character-megumi',   bg: 'bg-character-megumi/5',   glow: 'rgba(85,85,85,0.15)', glowColor: '#555555' },
  'naruto-uzumaki':   { border: 'border-character-naruto',   bg: 'bg-character-naruto/5',   glow: 'rgba(255,215,0,0.15)', glowColor: '#FFD700' },
  'sasuke-uchiha':    { border: 'border-character-sasuke',   bg: 'bg-character-sasuke/5',   glow: 'rgba(107,33,168,0.15)', glowColor: '#6B21A8' },
  'itachi-uchiha':    { border: 'border-character-itachi',   bg: 'bg-character-itachi/5',   glow: 'rgba(185,28,28,0.15)', glowColor: '#B91C1C' },
};

const PLAYER_IMAGE = '/resources/images/characters/player.jpeg';

type CarouselItem =
  | { kind: 'original' }
  | { kind: 'canon'; character: CanonCharacter };

function getBackgroundStyle(worldId: string | undefined): React.CSSProperties {
  const gradients: Record<string, string> = {
    'jujutsu-kaisen': 'linear-gradient(135deg, #2D1B69 0%, #0A0A1A 50%, #4C1D95 100%)',
    'naruto': 'linear-gradient(135deg, #16213E 0%, #0F3460 50%, #FF6B35 100%)',
  };
  return {
    background: gradients[worldId ?? ''] ?? 'linear-gradient(135deg, #1A1B3A 0%, #2D1B69 50%, #0D0D12 100%)',
  };
}

/* ─── Original character slide ──────────────────────────────────── */
function OriginalSlide({ expanded, onToggleExpand }: { expanded: boolean; onToggleExpand: () => void }) {
  return (
    <div className="flex flex-col h-full">
      {/* Hero background */}
      <div
        className="relative w-full h-48 md:h-56 flex-shrink-0 overflow-hidden"
        style={getBackgroundStyle(undefined)}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void-black" />
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-3xl"
            style={{ backgroundColor: PLAYER_THEME_COLOR }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-0 -mt-12 relative z-10 flex flex-col">
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-midnight-purple bg-deep-indigo shadow-xl flex-shrink-0 mb-4">
          <img
            src={PLAYER_IMAGE}
            alt="Nhân vật gốc"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Name & Badge */}
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-2xl font-heading font-bold text-starlight">Loki</h2>
          <span className="text-xs bg-royal-gold/20 text-royal-gold px-2.5 py-0.5 rounded-full font-medium">
            Nhân vật gốc
          </span>
        </div>
        <p className="text-mist/60 text-sm mb-1">Người xuyên không</p>
        <p className="text-mist/70 text-sm leading-relaxed mb-4">
          Tùy chỉnh tên và phân bổ điểm chỉ số ở bước tiếp theo.
        </p>

        {/* Stats */}
        <div className="space-y-2 mb-4">
          <StatBar label="Chiến Lực" value={150} max={200} color="bg-power-orange" />
          <StatBar label="HP" value={1000} max={2000} color="bg-hp-green" />
          <StatBar label="Tinh Thần" value={100} max={100} color="bg-mental-cyan" />
          <StatBar label="Thể Lực" value={100} max={100} color="bg-stamina-lime" />
        </div>

        {/* Expandable info */}
        <button
          onClick={onToggleExpand}
          className="text-xs text-mist/50 hover:text-royal-gold transition-colors flex items-center gap-1 mb-4"
        >
          {expanded ? '▲ Ẩn chi tiết' : '▼ Xem chỉ số chi tiết'}
        </button>

        {expanded && (
          <div className="animate-slide-up-sm space-y-2 pb-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-mist/60 bg-white/5 rounded-lg p-3">
              <span>Chiến lực: 150 (khởi đầu)</span>
              <span>HP: 1,000</span>
              <span>Tinh thần: 100</span>
              <span>Thể lực: 100</span>
              <span>Tuổi thọ: 100 năm</span>
              <span>Cảnh giới: Tân Thủ</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Canon character slide ─────────────────────────────────────── */
function CanonSlide({
  character,
  expanded,
  onToggleExpand,
}: {
  character: CanonCharacter;
  expanded: boolean;
  onToggleExpand: () => void;
}) {
  const rarityStyle = RARITY_COLORS[character.initialPower.rarity];
  const charColor = CHARACTER_CARD_COLORS[character.id];

  return (
    <div className="flex flex-col h-full">
      {/* Hero background */}
      <div
        className="relative w-full h-48 md:h-56 flex-shrink-0 overflow-hidden"
        style={getBackgroundStyle(character.worldId)}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void-black" />
        {/* Decorative glow */}
        {charColor && (
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-3xl"
            style={{ backgroundColor: charColor.glowColor, opacity: 0.4 }}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-0 -mt-12 relative z-10 flex flex-col">
        {/* Avatar */}
        <div className={`w-24 h-24 rounded-full overflow-hidden border-4 border-midnight-purple bg-deep-indigo shadow-xl flex-shrink-0 mb-4 ${charColor ? charColor.border.replace('border-', 'border-') : ''}`}>
          {CHARACTER_IMAGES[character.id] ? (
            <img
              src={CHARACTER_IMAGES[character.id]}
              alt={character.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl text-mist/30">?</div>
          )}
        </div>

        {/* Name & Rarity */}
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-2xl font-heading font-bold text-starlight">{character.name}</h2>
          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${rarityStyle.text} bg-white/5`}>
            [{rarityStyle.label}]
          </span>
        </div>
        <p className="text-royal-gold/80 text-sm mb-1">{character.title}</p>
        <p className="text-mist/70 text-sm leading-relaxed mb-4 line-clamp-3">{character.description}</p>

        {/* Stats */}
        <div className="space-y-2 mb-4">
          <StatBar
            label="Chiến Lực"
            value={character.initialStats.chiLuc}
            max={10000}
            color="bg-power-orange"
          />
          <StatBar
            label="HP"
            value={character.initialStats.hp}
            max={60000}
            color="bg-hp-green"
          />
          <StatBar
            label="Tinh Thần"
            value={character.initialStats.tinhThan}
            max={100}
            color="bg-mental-cyan"
          />
          <StatBar
            label="Thể Lực"
            value={character.initialStats.theLuc}
            max={100}
            color="bg-stamina-lime"
          />
        </div>

        {/* Expand / collapse */}
        <button
          onClick={onToggleExpand}
          className="text-xs text-mist/50 hover:text-royal-gold transition-colors flex items-center gap-1 mb-4"
        >
          {expanded ? '▲ Ẩn chi tiết' : '▼ Xem kỹ năng & năng lực'}
        </button>

        {expanded && (
          <div className="animate-slide-up-sm space-y-3 pb-4">
            {/* Power */}
            <div>
              <p className="text-xs font-medium text-mist/50 uppercase tracking-wider mb-1">Năng Lực Khởi Đầu</p>
              <div className={`p-3 rounded-lg bg-deep-indigo/50 border ${rarityStyle.border}`}>
                <p className={`text-sm font-semibold ${rarityStyle.text}`}>{character.initialPower.name}</p>
                <p className="text-mist/70 text-xs mt-1">{character.initialPower.description}</p>
                {character.initialPower.debuffs && character.initialPower.debuffs.length > 0 && (
                  <div className="mt-2 flex flex-col gap-1">
                    {character.initialPower.debuffs.map((d, i) => (
                      <p key={i} className="text-hp-red/70 text-xs">{d}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Abilities */}
            <div>
              <p className="text-xs font-medium text-mist/50 uppercase tracking-wider mb-1">Kỹ Năng</p>
              <p className="text-mist/60 text-xs whitespace-pre-line leading-relaxed">{character.abilities}</p>
            </div>

            {/* Extra stats */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-mist/60 bg-white/5 rounded-lg p-3">
              <span>Tuổi thọ: {character.initialStats.tuoiTho} năm</span>
              <span>Cảnh giới: {character.initialStats.canhGioi}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Stat bar sub-component ────────────────────────────────────── */
function StatBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-0.5">
        <span className="text-mist/60">{label}</span>
        <span className="text-mist/80 font-mono font-semibold">{value.toLocaleString()}</span>
      </div>
      <div className="stat-bar">
        <div className={`stat-bar-fill ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ─── Main screen ───────────────────────────────────────────────── */
const SWIPE_THRESHOLD = 50;

export default function CharacterSelectScreen() {
  const { selectedWorld, setSelectedCharacter, setPlayerName, setScreen } = useGameStore();

  const worldCharacters = CANON_CHARACTERS.filter((c) => c.worldId === selectedWorld?.id);

  const slides: CarouselItem[] = [
    { kind: 'original' },
    ...worldCharacters.map((c) => ({ kind: 'canon' as const, character: c })),
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDiff, setTouchDiff] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);

  const totalSlides = slides.length;

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, totalSlides - 1));
      setCurrentIndex(clamped);
      setExpandedId(null);
    },
    [totalSlides],
  );

  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  /* ─── Touch handlers ─────────────────────────────────────────── */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setTouchDiff(0);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (touchStart === null) return;
    setTouchDiff(e.touches[0].clientX - touchStart);
  }, [touchStart]);

  const handleTouchEnd = useCallback(() => {
    if (touchStart === null) return;
    const diff = touchDiff;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff < 0) goNext();
      else goPrev();
    }
    setTouchStart(null);
    setTouchDiff(0);
  }, [touchStart, touchDiff, goNext, goPrev]);

  /* ─── Keyboard ───────────────────────────────────────────────── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  /* ─── Confirm ──────────────────────────────────────────────────── */
  const currentItem = slides[currentIndex];

  const handleConfirm = () => {
    if (!currentItem) return;
    if (currentItem.kind === 'original') {
      setSelectedCharacter(null);
      setPlayerName('Loki');
      setScreen('character-create');
    } else {
      setSelectedCharacter(currentItem.character);
      setPlayerName(currentItem.character.name);
      setScreen('story-point-select');
    }
  };

  const translateX = -currentIndex * 100;

  return (
    <div className="min-h-screen bg-void-black flex flex-col">
      {/* Header */}
      <div className="px-5 pt-5 pb-2 flex-shrink-0">
        <button
          onClick={() => setScreen('world-select')}
          className="text-mist hover:text-starlight transition-colors flex items-center gap-1 text-sm"
        >
          ← Quay lại
        </button>
        <h1 className="text-2xl md:text-3xl font-heading font-bold text-starlight mt-2">
          Chọn Nhân Vật
        </h1>
        <p className="text-mist/70 text-sm">
          {selectedWorld?.name ?? 'Thế giới'}
        </p>
      </div>

      {/* Carousel container */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Slides area */}
        <div className="flex-1 relative overflow-hidden px-0">
          {/* Left arrow */}
          {currentIndex > 0 && (
            <button
              onClick={goPrev}
              className="carousel-arrow left-2"
              aria-label="Trước"
            >
              ‹
            </button>
          )}

          {/* Right arrow */}
          {currentIndex < totalSlides - 1 && (
            <button
              onClick={goNext}
              className="carousel-arrow right-2"
              aria-label="Sau"
            >
              ›
            </button>
          )}

          {/* Track */}
          <div
            ref={trackRef}
            className="carousel-track h-full"
            style={{ transform: `translateX(${translateX + (touchStart !== null ? (touchDiff / window.innerWidth) * 100 : 0)}%)` }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {slides.map((item) => (
              <div key={item.kind === 'original' ? 'original' : item.character.id} className="carousel-slide h-full">
                {item.kind === 'original' ? (
                  <OriginalSlide
                    expanded={expandedId === 'original'}
                    onToggleExpand={() =>
                      setExpandedId((prev) => (prev === 'original' ? null : 'original'))
                    }
                  />
                ) : (
                  <CanonSlide
                    character={item.character}
                    expanded={expandedId === item.character.id}
                    onToggleExpand={() =>
                      setExpandedId((prev) => (prev === item.character.id ? null : item.character.id))
                    }
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Dots + Swipe hint */}
        <div className="flex-shrink-0 px-5 py-3">
          <div className="flex items-center justify-center gap-1.5">
            {slides.map((item, dotIdx) => (
              <button
                key={item.kind === 'original' ? 'dot-original' : `dot-${item.character.id}`}
                className={`carousel-dot ${dotIdx === currentIndex ? 'active' : ''}`}
                onClick={() => goTo(dotIdx)}
                aria-label={`Chuyển đến slide ${dotIdx + 1}`}
              />
            ))}
          </div>
          {totalSlides > 1 && currentIndex === 0 && (
            <p className="text-center text-mist/30 text-xs mt-2 swipe-hint">
              ← Vuốt để xem thêm →
            </p>
          )}
        </div>

        {/* Confirm button */}
        <div className="flex-shrink-0 px-5 pb-6">
          {currentItem && (
            <div className="animate-slide-up">
              <button
                onClick={handleConfirm}
                className="w-full py-3.5 rounded-xl bg-royal-gold text-void-black font-heading font-bold text-lg hover:bg-royal-gold/90 active:scale-[0.98] transition-all"
              >
                {currentItem.kind === 'original'
                  ? 'Tạo Nhân Vật →'
                  : `Chơi với ${currentItem.character.name} →`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}