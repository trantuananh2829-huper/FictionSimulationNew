import type { World } from '../../engine/types';

const WORLD_IMAGES: Record<string, string> = {
  'naruto': '/resources/images/worldSelection/Naruto.jpeg',
  'jujutsu-kaisen': '/resources/images/worldSelection/JujutsuKaisen.jpeg',
};

interface WorldCardProps {
  world: World;
  selected?: boolean;
  onClick?: () => void;
}

export default function WorldCard({ world, selected, onClick }: WorldCardProps) {
  const imgSrc = WORLD_IMAGES[world.id];

  return (
    <button
      onClick={onClick}
      className={`
        group relative rounded-2xl border-2 p-0 overflow-hidden 
        transition-all duration-500 ease-out text-left
        hover:scale-[1.02] hover:-translate-y-1 hover:shadow-card-hover
        ${selected
          ? 'border-royal-gold shadow-lg shadow-royal-gold/20 ring-1 ring-royal-gold/30 selected-glow'
          : 'border-white/10 hover:border-white/30'
        }
        animate-scale-in-subtle
      `}

      aria-pressed={selected}
      aria-label={`Chọn thế giới: ${world.name}`}
    >
      {/* World image */}
      <div className="aspect-[7/5] overflow-hidden bg-deep-indigo relative">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={world.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl"></div>
        )}
        {/* Gradient overlay at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-indigo/80 via-transparent to-transparent" />
      </div>

      {/* Info */}
      <div className="p-4 bg-gradient-to-b from-midnight-purple/50 to-deep-indigo/80">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-mist mb-2">
          {world.genre}
        </span>
        <h3 className="text-lg font-heading font-bold text-starlight">{world.name}</h3>
        <p className="text-sm text-mist mt-1 line-clamp-2">{world.description}</p>
      </div>

      {/* Selected checkmark */}
      {selected && (
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-royal-gold flex items-center justify-center shadow-lg animate-scale-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0D0D12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}
    </button>
  );
}
