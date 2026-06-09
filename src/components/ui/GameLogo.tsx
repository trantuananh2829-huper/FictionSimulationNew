export default function GameLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-portal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2D1B69" />
          <stop offset="100%" stopColor="#0D0D12" />
        </linearGradient>
        <linearGradient id="logo-text" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="50%" stopColor="#FFB703" />
          <stop offset="100%" stopColor="#FF6B35" />
        </linearGradient>
        <filter id="logo-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feFlood floodColor="#FFB703" floodOpacity="0.5" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Portal ring behind text */}
      <ellipse cx="200" cy="60" rx="160" ry="45" fill="none" stroke="#2D1B69" strokeWidth="2" opacity="0.5">
        <animate attributeName="stroke-opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="200" cy="60" rx="140" ry="38" fill="none" stroke="#FFB703" strokeWidth="1" opacity="0.3">
        <animate attributeName="stroke-opacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite" />
      </ellipse>

      {/* Energy particles */}
      <circle cx="60" cy="40" r="2" fill="#FFB703" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
        <animate attributeName="cy" values="40;35;40" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="340" cy="45" r="1.5" fill="#FFD700" opacity="0.5">
        <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.5s" repeatCount="indefinite" />
        <animate attributeName="cy" values="45;38;45" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="85" r="1" fill="#FFB703" opacity="0.4">
        <animate attributeName="opacity" values="0.2;0.6;0.2" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="300" cy="80" r="1.5" fill="#FFD700" opacity="0.5">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2.2s" repeatCount="indefinite" />
      </circle>

      {/* Main title text */}
      <text
        x="200" y="55"
        textAnchor="middle"
        fill="url(#logo-text)"
        fontSize="42"
        fontFamily="'Fredoka', sans-serif"
        fontWeight="700"
        letterSpacing="-0.02em"
        filter="url(#logo-glow)"
      >
        XUYÊN KHÔNG
      </text>

      {/* Subtitle */}
      <text
        x="200" y="85"
        textAnchor="middle"
        fill="#A8DADC"
        fontSize="14"
        fontFamily="'Noto Sans', sans-serif"
        fontWeight="400"
        letterSpacing="0.15em"
      >
        MỖI LỰA CHỌN THAY ĐỔI SỐ PHẬN
      </text>

      {/* Decorative lines */}
      <line x1="80" y1="95" x2="150" y2="95" stroke="#FFB703" strokeWidth="1" opacity="0.3" />
      <line x1="250" y1="95" x2="320" y2="95" stroke="#FFB703" strokeWidth="1" opacity="0.3" />
      <circle cx="200" cy="95" r="2" fill="#FFB703" opacity="0.5" />
    </svg>
  );
}
