interface StatBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
  icon?: string;
  showValue?: boolean;
}

export default function StatBar({ label, value, max, color, icon, showValue = true }: StatBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex items-center gap-2">
      {icon && <span className="text-sm w-4 text-center">{icon}</span>}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-xs mb-0.5">
          <span className="text-mist font-medium tracking-wider uppercase">{label}</span>
          {showValue && (
            <span className="text-royal-gold font-mono font-medium">
              {value}
              {max < 10000 && <span className="text-mist/50">/{max}</span>}
            </span>
          )}
        </div>
        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
