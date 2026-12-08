import React from 'react';

export const CastleMapScene: React.FC = () => {
  return (
    <svg
      viewBox="0 0 340 540"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    >
      <defs>
        <linearGradient id="castleWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7F9" />
          <stop offset="100%" stopColor="#FCE1EC" />
        </linearGradient>
        <linearGradient id="castleTurretGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF6FAE" />
          <stop offset="100%" stopColor="#C81E6E" />
        </linearGradient>
        <linearGradient id="castleKeepRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A4CFC" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id="meadowBackGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-meadow-light)" />
          <stop offset="100%" stopColor="var(--color-meadow-dark)" />
        </linearGradient>
        <linearGradient id="pathFillGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5E1" />
          <stop offset="100%" stopColor="#FFE8ED" />
        </linearGradient>
      </defs>

      {/* Distant Rolling Meadow Hill Behind Castle */}
      <path
        d="M -10 175 Q 75 110 170 128 T 350 165 L 350 545 L -10 545 Z"
        fill="var(--color-meadow-dark)"
        opacity="0.35"
      />

      {/* Main Castle Hill */}
      <path
        d="M -10 190 Q 85 128 170 132 Q 255 136 350 185 L 350 545 L -10 545 Z"
        fill="url(#meadowBackGrad)"
        opacity="0.9"
      />

      {/* Foreground Gentle Meadow Swell */}
      <path
        d="M -10 275 Q 110 245 215 275 T 350 265 L 350 545 L -10 545 Z"
        fill="var(--color-meadow-light)"
        opacity="0.6"
      />

      {/* === FAIRYTALE CASTLE AT TOP OF HILL === */}
      <g>
        {/* Left flanking trees */}
        <g opacity="0.92">
          <rect x="44" y="130" width="8" height="24" rx="3" fill="#8B5A2B" />
          <circle cx="48" cy="122" r="18" fill="#56B935" />
          <circle cx="38" cy="128" r="12" fill="#98E25B" />
          <circle cx="58" cy="128" r="11" fill="#56B935" />
        </g>

        {/* Right flanking trees */}
        <g opacity="0.92">
          <rect x="288" y="128" width="8" height="24" rx="3" fill="#8B5A2B" />
          <circle cx="292" cy="120" r="17" fill="#56B935" />
          <circle cx="282" cy="127" r="12" fill="#98E25B" />
          <circle cx="302" cy="126" r="11" fill="#56B935" />
        </g>

        {/* Castle Shadow on Hill */}
        <ellipse cx="170" cy="144" rx="72" ry="10" fill="#26181C" opacity="0.14" />

        {/* Back Tall Central Keep Tower */}
        <rect
          x="148"
          y="46"
          width="44"
          height="64"
          rx="4"
          fill="url(#castleWallGrad)"
          stroke="#F4A9C8"
          strokeWidth="2"
        />
        {/* Keep Spire Roof */}
        <polygon
          points="170,12 142,48 198,48"
          fill="url(#castleKeepRoof)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Central Spire Flagpole & Pennant */}
        <line x1="170" y1="2" x2="170" y2="14" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <polygon
          points="170,2 188,7 170,12"
          fill="#FFE042"
          stroke="#F59E0B"
          strokeWidth="1"
          className="animate-sway"
          style={{ transformOrigin: '170px 7px' }}
        />
        {/* Castle Spire Twinkling Sparkles */}
        <circle cx="136" cy="24" r="2.2" fill="#FFE042" className="animate-twinkle" />
        <circle cx="204" cy="22" r="2.5" fill="#FFFFFF" className="animate-twinkle" style={{ animationDelay: '0.7s' }} />
        <circle cx="170" cy="0" r="2" fill="#FFE042" className="animate-twinkle" style={{ animationDelay: '1.2s' }} />
        {/* Keep Arched Window */}
        <path d="M 162 72 A 8 8 0 0 1 178 72 L 178 86 L 162 86 Z" fill="#FFE042" stroke="#D81B7A" strokeWidth="1.5" />

        {/* Left & Right Curtain Walls + Battlements */}
        <rect
          x="110"
          y="88"
          width="120"
          height="54"
          rx="4"
          fill="url(#castleWallGrad)"
          stroke="#F4A9C8"
          strokeWidth="2"
        />
        {/* Wall Battlements */}
        {[114, 130, 146, 182, 198, 214].map((bx) => (
          <rect
            key={bx}
            x={bx}
            y="81"
            width="10"
            height="9"
            rx="1.5"
            fill="#FFF7F9"
            stroke="#F4A9C8"
            strokeWidth="1.5"
          />
        ))}

        {/* Left Turret Tower */}
        <rect
          x="96"
          y="64"
          width="30"
          height="78"
          rx="4"
          fill="url(#castleWallGrad)"
          stroke="#F4A9C8"
          strokeWidth="2"
        />
        <polygon
          points="111,34 91,66 131,66"
          fill="url(#castleTurretGrad)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="111" y1="24" x2="111" y2="35" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <polygon
          points="111,24 125,28 111,32"
          fill="#FFE042"
          className="animate-sway"
          style={{ transformOrigin: '111px 28px', animationDelay: '0.4s' }}
        />
        <path d="M 106 86 A 5 5 0 0 1 116 86 L 116 98 L 106 98 Z" fill="#FFE042" stroke="#D81B7A" strokeWidth="1.4" />

        {/* Right Turret Tower */}
        <rect
          x="214"
          y="64"
          width="30"
          height="78"
          rx="4"
          fill="url(#castleWallGrad)"
          stroke="#F4A9C8"
          strokeWidth="2"
        />
        <polygon
          points="229,34 209,66 249,66"
          fill="url(#castleTurretGrad)"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="229" y1="24" x2="229" y2="35" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <polygon
          points="229,24 243,28 229,32"
          fill="#FFE042"
          className="animate-sway"
          style={{ transformOrigin: '229px 28px', animationDelay: '0.9s' }}
        />
        <path d="M 224 86 A 5 5 0 0 1 234 86 L 234 98 L 224 98 Z" fill="#FFE042" stroke="#D81B7A" strokeWidth="1.4" />

        {/* Grand Castle Gatehouse Arch */}
        <path
          d="M 152 142 L 152 114 A 18 18 0 0 1 188 114 L 188 142 Z"
          fill="#8B4513"
          stroke="#F59E0B"
          strokeWidth="3"
        />
        {/* Wooden Gate Planks & Golden Knocker */}
        <line x1="170" y1="98" x2="170" y2="142" stroke="#5C2D0C" strokeWidth="2" />
        <circle cx="163" cy="124" r="2.2" fill="#FFE042" />
        <circle cx="177" cy="124" r="2.2" fill="#FFE042" />
        {/* Warm glow welcoming at castle gate */}
        <ellipse cx="170" cy="143" rx="22" ry="5" fill="#FFE042" opacity="0.45" />
      </g>

      {/* === WINDING STORYBOOK PATHWAY FROM CASTLE GATE THROUGH ALL 6 NODES === */}
      {/* Outer Soft Shadow */}
      <path
        d="M 170 144 C 170 168, 86 156, 86 196 C 86 232, 254 202, 254 242 C 254 282, 86 268, 86 312 C 86 352, 254 322, 254 362 C 254 402, 86 388, 86 432 C 86 468, 254 436, 254 476 C 254 508, 195 524, 175 545"
        fill="none"
        stroke="#26181C"
        strokeWidth="44"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.12"
      />

      {/* Pink Border Edge of Pathway */}
      <path
        d="M 170 144 C 170 168, 86 156, 86 196 C 86 232, 254 202, 254 242 C 254 282, 86 268, 86 312 C 86 352, 254 322, 254 362 C 254 402, 86 388, 86 432 C 86 468, 254 436, 254 476 C 254 508, 195 524, 175 545"
        fill="none"
        stroke="#F4A9C8"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cream Cobblestone Road Body */}
      <path
        d="M 170 144 C 170 168, 86 156, 86 196 C 86 232, 254 202, 254 242 C 254 282, 86 268, 86 312 C 86 352, 254 322, 254 362 C 254 402, 86 388, 86 432 C 86 468, 254 436, 254 476 C 254 508, 195 524, 175 545"
        fill="none"
        stroke="url(#pathFillGrad)"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Golden Stepping Stone Dashes Along the Path */}
      <path
        d="M 170 144 C 170 168, 86 156, 86 196 C 86 232, 254 202, 254 242 C 254 282, 86 268, 86 312 C 86 352, 254 322, 254 362 C 254 402, 86 388, 86 432 C 86 468, 254 436, 254 476 C 254 508, 195 524, 175 545"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeDasharray="10 14"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Small Meadow Bushes & Wildflowers Framing the Winding Path */}
      <g opacity="0.92">
        <circle cx="28" cy="252" r="14" fill="#56B935" />
        <circle cx="42" cy="258" r="10" fill="#98E25B" />
        <circle cx="312" cy="304" r="15" fill="#56B935" />
        <circle cx="298" cy="310" r="10" fill="#98E25B" />
        <circle cx="30" cy="396" r="13" fill="#56B935" />
        <circle cx="310" cy="436" r="14" fill="#56B935" />

        {/* Meadow wildflowers */}
        <circle cx="52" cy="204" r="4.5" fill="#FFE042" />
        <circle cx="290" cy="198" r="4.5" fill="#FF87B7" />
        <circle cx="44" cy="342" r="4" fill="#FFFFFF" />
        <circle cx="295" cy="382" r="4.5" fill="#FFE042" />
        <circle cx="55" cy="488" r="5" fill="#FF87B7" />
        <circle cx="292" cy="500" r="4.5" fill="#FFE042" />
      </g>
    </svg>
  );
};
