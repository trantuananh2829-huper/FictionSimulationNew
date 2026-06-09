export default function JujutsuKaisenWorld({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="jjk-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2D1B69" />
          <stop offset="100%" stopColor="#0A0A1A" />
        </linearGradient>
        <radialGradient id="jjk-glow" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#9B5DE5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#9B5DE5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jjk-cursed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7B2FBE" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="280" height="200" fill="url(#jjk-bg)" />
      <rect width="280" height="200" fill="url(#jjk-glow)" />

      {/* City skyline silhouette */}
      <g opacity="0.6">
        <rect x="20" y="90" width="30" height="110" fill="#1A1A3A" rx="2" />
        <rect x="55" y="70" width="25" height="130" fill="#1A1A3A" rx="2" />
        <rect x="85" y="100" width="35" height="100" fill="#1A1A3A" rx="2" />
        <rect x="125" y="60" width="30" height="140" fill="#1A1A3A" rx="2" />
        <rect x="160" y="85" width="28" height="115" fill="#1A1A3A" rx="2" />
        <rect x="193" y="75" width="32" height="125" fill="#1A1A3A" rx="2" />
        <rect x="230" y="95" width="30" height="105" fill="#1A1A3A" rx="2" />
      </g>

      {/* Cursed energy domain - eye of domination */}
      <g transform="translate(140, 85)">
        <circle r="40" fill="none" stroke="#9B5DE5" strokeWidth="1.5" opacity="0.5" />
        <circle r="30" fill="none" stroke="#7B2FBE" strokeWidth="1" opacity="0.7" />
        <ellipse rx="18" ry="10" fill="#4C1D95" opacity="0.8" />
        <circle r="5" fill="#F15BB5" opacity="0.9" />
        <circle r="2" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Cursed energy wisps */}
      <g opacity="0.6">
        <path d="M60,120 Q80,100 70,80 Q60,60 80,50" fill="none" stroke="#9B5DE5" strokeWidth="2" strokeLinecap="round" />
        <path d="M200,130 Q180,110 190,90 Q200,70 180,60" fill="none" stroke="#7B2FBE" strokeWidth="2" strokeLinecap="round" />
        <path d="M100,140 Q120,120 110,100 Q100,80 120,70" fill="none" stroke="#F15BB5" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Floating cursed spirits */}
      <g opacity="0.4">
        <circle cx="50" cy="45" r="8" fill="#4C1D95" />
        <circle cx="50" cy="45" r="4" fill="#9B5DE5" opacity="0.6" />
        <circle cx="230" cy="40" r="6" fill="#7B2FBE" />
        <circle cx="230" cy="40" r="3" fill="#F15BB5" opacity="0.6" />
      </g>

      {/* School gate silhouette (Jujutsu High) */}
      <g transform="translate(140, 165)" opacity="0.5">
        <rect x="-25" y="-15" width="50" height="30" fill="none" stroke="#9B5DE5" strokeWidth="1.5" rx="3" />
        <line x1="-15" y1="-15" x2="-15" y2="15" stroke="#7B2FBE" strokeWidth="1" />
        <line x1="15" y1="-15" x2="15" y2="15" stroke="#7B2FBE" strokeWidth="1" />
        <text x="0" y="3" textAnchor="middle" fill="#9B5DE5" fontSize="8" fontFamily="serif" fontWeight="bold">呪</text>
      </g>

      {/* Particles */}
      <circle cx="40" cy="30" r="1.5" fill="#9B5DE5" opacity="0.7" />
      <circle cx="180" cy="25" r="1" fill="#F15BB5" opacity="0.8" />
      <circle cx="250" cy="55" r="1.5" fill="#7B2FBE" opacity="0.6" />
      <circle cx="90" cy="35" r="1" fill="#9B5DE5" opacity="0.5" />
    </svg>
  );
}
