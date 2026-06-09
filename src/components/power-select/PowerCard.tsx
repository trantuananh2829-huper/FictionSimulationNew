import type { Power } from '../../engine/types';
import { RARITY_COLORS } from '../../data/constants';

interface PowerCardProps {
  power: Power;
  selected?: boolean;
  onClick?: () => void;
}

export default function PowerCard({ power, selected, onClick }: PowerCardProps) {
  const rarityStyle = RARITY_COLORS[power.rarity];

  return (
    <button
      onClick={onClick}
      className={`
        group relative rounded-2xl border-2 p-5 text-left w-full
        transition-all duration-500 ease-out
        hover:scale-[1.01] hover:-translate-y-0.5
        ${selected
          ? `${rarityStyle.border} shadow-lg selected-glow`
          : 'border-white/10 hover:border-white/30'
        }
        ${selected && power.rarity === 'S' ? 'animate-glow-pulse' : ''}
        bg-gradient-card
      `}
    >
      {/* Rarity badge */}
      <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-bold ${rarityStyle.bg} text-void-black transition-all duration-300 ${selected ? 'scale-110' : ''}`}>
        {rarityStyle.label}
      </div>

      {/* Power name */}
      <h3 className={`text-lg font-heading font-bold ${rarityStyle.text} mb-2 pr-12`}>
        {power.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-mist leading-relaxed mb-3">{power.description}</p>

      {/* Debuffs */}
      {power.debuffs && power.debuffs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {power.debuffs.map((debuff, i) => (
            <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-hp-red/15 text-hp-red border border-hp-red/20">
              {debuff}
            </span>
          ))}
        </div>
      )}

      {/* Selected indicator */}
      {selected && (
        <div className={`absolute bottom-3 right-3 w-6 h-6 rounded-full ${rarityStyle.bg} flex items-center justify-center animate-scale-in`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0D0D12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}
    </button>
  );
}
