import { useAudio } from '../../hooks/useAudio';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const variantStyles = {
  primary: 'bg-crimson hover:bg-crimson/90 text-white shadow-lg shadow-crimson/20',
  secondary: 'bg-midnight-purple/80 hover:bg-midnight-purple border border-white/10 text-starlight',
  ghost: 'bg-transparent border border-white/20 hover:border-royal-gold hover:bg-royal-gold/5 text-starlight',
  danger: 'bg-hp-red/20 hover:bg-hp-red/30 border border-hp-red/30 text-hp-red',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-xl',
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  fullWidth = false,
}: ButtonProps) {
  const { playSfx } = useAudio();

  const handleClick = () => {
    playSfx();
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || loading}
      className={`
        relative font-heading font-semibold 
        transition-all duration-300 ease-out 
        active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed
        btn-glow
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          {children}
        </span>
      ) : children}
    </button>
  );
}
