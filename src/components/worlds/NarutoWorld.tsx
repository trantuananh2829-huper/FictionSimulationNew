export default function NarutoWorld({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="naruto-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#16213E" />
          <stop offset="100%" stopColor="#0F3460" />
        </linearGradient>
        <radialGradient id="naruto-sunset" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="naruto-chakra" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0" />
          <stop offset="50%" stopColor="#FF6B35" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="280" height="200" fill="url(#naruto-bg)" />
      <rect width="280" height="200" fill="url(#naruto-sunset)" />

      {/* Sunset sky */}
      <circle cx="140" cy="30" r="25" fill="#FF6B35" opacity="0.15" />
      <circle cx="140" cy="30" r="15" fill="#FFD166" opacity="0.2" />

      {/* Mountains */}
      <polygon points="0,200 60,80 120,200" fill="#1A1A3A" opacity="0.7" />
      <polygon points="80,200 150,60 220,200" fill="#1A1A3A" opacity="0.5" />
      <polygon points="160,200 230,90 280,200" fill="#1A1A3A" opacity="0.6" />

      {/* Konoha village - Hokage monument */}
      <g transform="translate(140, 110)">
        {/* Mountain with faces */}
        <polygon points="-50,50 0,-30 50,50" fill="#2D2D5E" />
        <polygon points="-40,50 0,-25 40,50" fill="#3D3D7E" opacity="0.7" />

        {/* Hokage faces (simplified) */}
        <g opacity="0.6">
          <ellipse cx="-15" cy="10" rx="5" ry="7" fill="#4A4A6A" />
          <ellipse cx="15" cy="10" rx="5" ry="7" fill="#4A4A6A" />
          <circle cx="-15" cy="8" r="1.5" fill="#FF6B35" opacity="0.5" />
          <circle cx="15" cy="8" r="1.5" fill="#FF6B35" opacity="0.5" />
        </g>
      </g>

      {/* Village buildings */}
      <g opacity="0.5">
        <rect x="30" y="140" width="20" height="25" fill="#1A1A3A" rx="1" />
        <polygon points="30,140 40,130 50,140" fill="#2D1B69" />
        <rect x="55" y="145" width="18" height="20" fill="#1A1A3A" rx="1" />
        <polygon points="55,145 64,136 73,145" fill="#2D1B69" />
        <rect x="205" y="142" width="22" height="23" fill="#1A1A3A" rx="1" />
        <polygon points="205,142 216,132 227,142" fill="#2D1B69" />
        <rect x="232" y="148" width="16" height="17" fill="#1A1A3A" rx="1" />
        <polygon points="232,148 240,140 248,148" fill="#2D1B69" />
      </g>

      {/* Hokage tower */}
      <g transform="translate(140, 145)" opacity="0.6">
        <rect x="-12" y="-20" width="24" height="35" fill="#2D1B69" rx="2" />
        <polygon points="-15,-20 0,-30 15,-20" fill="#3D3D7E" />
        <rect x="-3" y="-8" width="6" height="8" fill="#FFD166" opacity="0.4" />
        <text x="0" y="-24" textAnchor="middle" fill="#FF6B35" fontSize="6" fontWeight="bold">火</text>
      </g>

      {/* Swirling chakra in sky */}
      <g opacity="0.4">
        <path d="M80,50 Q100,40 120,50 Q140,60 160,50 Q180,40 200,50" fill="none" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" />
        <path d="M60,65 Q90,55 120,65 Q150,75 180,65 Q210,55 240,65" fill="none" stroke="#FFD166" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Leaf symbol */}
      <g transform="translate(140, 170)" opacity="0.5">
        <circle r="10" fill="none" stroke="#FF6B35" strokeWidth="1.5" />
        <path d="M0,-8 Q5,-2 0,6 Q-5,-2 0,-8" fill="#FF6B35" opacity="0.6" />
      </g>

      {/* Particles */}
      <circle cx="50" cy="30" r="1.5" fill="#FF6B35" opacity="0.7" />
      <circle cx="200" cy="35" r="1" fill="#FFD166" opacity="0.8" />
      <circle cx="100" cy="20" r="1.5" fill="#FF6B35" opacity="0.5" />
      <circle cx="250" cy="45" r="1" fill="#FFD166" opacity="0.6" />
    </svg>
  );
}
