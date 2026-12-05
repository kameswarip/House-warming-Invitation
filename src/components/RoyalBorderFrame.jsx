import React from 'react';

const HangingGarlandCluster = ({ side = 'left' }) => {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 260 280"
      className={`border-hanging-cluster border-hanging-${side}`}
      style={isRight ? { transform: 'scaleX(-1)' } : undefined}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`brassGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6114" />
          <stop offset="40%" stopColor="#F4D06F" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#6E4A08" />
        </linearGradient>
        <radialGradient id={`lampGlow-${side}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFB703" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFB703" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`garlandGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E6DCC8" />
          <stop offset="50%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#D8CCB4" />
        </linearGradient>
      </defs>

      {/* Strand 1 (Outer Long Garland with Pink Tassel) */}
      <g className="sway-slow">
        <rect x="16" y="0" width="8" height="235" rx="4" fill={`url(#garlandGrad-${side})`} />
        {Array.from({ length: 18 }).map((_, i) => (
          <ellipse
            key={i}
            cx="20"
            cy={8 + i * 13}
            rx="5.5"
            ry="4"
            fill={i % 3 === 0 ? '#FFFDF9' : '#F3EAD8'}
            stroke="#D6C7AE"
            strokeWidth="0.6"
          />
        ))}
        {/* Pink/Magenta Flower Tassel */}
        <circle cx="20" cy="242" r="5" fill="#D81B60" />
        <path d="M12 246 Q20 264 28 246 Z" fill="#EC407A" />
        <circle cx="20" cy="256" r="3" fill="#AD1457" />
      </g>

      {/* Strand 2 (Hanging Brass Bell/Lamp) */}
      <g className="sway-medium">
        <line x1="56" y1="0" x2="56" y2="112" stroke="#B8860B" strokeWidth="1.6" />
        <circle cx="56" cy="112" r="22" fill={`url(#lampGlow-${side})`} />
        <path d="M44 114 Q56 124 68 114 L64 109 L48 109 Z" fill={`url(#brassGrad-${side})`} />
        <ellipse cx="56" cy="109" rx="10" ry="2.5" fill="#FFE082" />
        <path d="M54 108 Q56 99 58 108 Z" fill="#FFF176" />
        <circle cx="56" cy="121" r="2.2" fill="#D4AF37" />
      </g>

      {/* Strand 3 (Medium Garland with Pink Tassel) */}
      <g className="sway-slow">
        <rect x="92" y="0" width="7" height="165" rx="3.5" fill={`url(#garlandGrad-${side})`} />
        {Array.from({ length: 13 }).map((_, i) => (
          <ellipse
            key={i}
            cx="95.5"
            cy={7 + i * 12.5}
            rx="5"
            ry="3.6"
            fill={i % 2 === 0 ? '#FFFDF9' : '#EFE4D0'}
            stroke="#D6C7AE"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="95.5" cy="171" r="4.5" fill="#D81B60" />
        <path d="M88 175 Q95.5 190 103 175 Z" fill="#EC407A" />
      </g>

      {/* Strand 4 (Hanging Brass Lamp Lower) */}
      <g className="sway-medium">
        <line x1="132" y1="0" x2="132" y2="195" stroke="#B8860B" strokeWidth="1.6" />
        <circle cx="132" cy="195" r="24" fill={`url(#lampGlow-${side})`} />
        <path d="M119 197 Q132 208 145 197 L141 192 L123 192 Z" fill={`url(#brassGrad-${side})`} />
        <ellipse cx="132" cy="192" rx="11" ry="2.5" fill="#FFE082" />
        <path d="M130 191 Q132 181 134 191 Z" fill="#FFF176" />
        <circle cx="132" cy="205" r="2.4" fill="#D4AF37" />
      </g>

      {/* Strand 5 (Shorter Garland with Pink Tassel) */}
      <g className="sway-slow">
        <rect x="168" y="0" width="6.5" height="122" rx="3" fill={`url(#garlandGrad-${side})`} />
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse
            key={i}
            cx="171"
            cy={7 + i * 13}
            rx="4.5"
            ry="3.4"
            fill={i % 2 === 0 ? '#FFFDF9' : '#EFE4D0'}
            stroke="#D6C7AE"
            strokeWidth="0.5"
          />
        ))}
        <circle cx="171" cy="128" r="4" fill="#D81B60" />
        <path d="M164 132 Q171 145 178 132 Z" fill="#EC407A" />
      </g>

      {/* Strand 6 (Short Hanging Brass Lamp) */}
      <g className="sway-medium">
        <line x1="205" y1="0" x2="205" y2="85" stroke="#B8860B" strokeWidth="1.5" />
        <circle cx="205" cy="85" r="19" fill={`url(#lampGlow-${side})`} />
        <path d="M195 87 Q205 95 215 87 L212 83 L198 83 Z" fill={`url(#brassGrad-${side})`} />
        <ellipse cx="205" cy="83" rx="8.5" ry="2" fill="#FFE082" />
        <path d="M203.5 82 Q205 74 206.5 82 Z" fill="#FFF176" />
      </g>
    </svg>
  );
};

const BananaLeaf = ({
  transform,
  fillId,
  veinColor = '#DCE6B0',
  stemColor = '#D2DCAE',
  opacity = 1,
}) => (
  <g transform={transform} opacity={opacity}>
    {/* Pale green petiole stem */}
    <path
      d="M-3 0 Q-1 -16 0 -32 L3 -32 Q2 -16 1 0 Z"
      fill={stemColor}
    />
    {/* Broad paddle-shaped banana leaf blade with subtle natural wave and rounded tip */}
    <path
      d="M0 -24 C-14 -32, -23 -56, -24 -86 C-25 -114, -19 -140, -13 -154 C-7 -164, 7 -164, 13 -154 C19 -140, 24 -112, 23 -84 C22 -56, 13 -32, 0 -24 Z"
      fill={`url(#${fillId})`}
    />
    {/* Subtle darker shadow half of leaf blade for 3D fold */}
    <path
      d="M0 -24 C-14 -32, -23 -56, -24 -86 C-25 -114, -19 -140, -13 -154 C-7 -164, 0 -164, 0 -161 Z"
      fill="#1E350D"
      opacity="0.16"
    />
    {/* Central tapered midrib */}
    <path
      d="M-2 -22 Q-0.8 -92 0 -158 Q0.8 -92 2 -22 Z"
      fill={veinColor}
      opacity="0.88"
    />
    {/* Fine parallel lateral veins */}
    {[-36, -48, -60, -72, -84, -96, -108, -120, -132, -144].map((y, idx) => {
      const halfW = idx < 2 ? 14 : idx < 7 ? 20 : 14;
      return (
        <g key={y} stroke={veinColor} strokeWidth="0.65" opacity="0.34" fill="none">
          <path d={`M-1 ${y} Q${-halfW * 0.55} ${y - 4} ${-halfW} ${y - 8}`} />
          <path d={`M1 ${y} Q${halfW * 0.55} ${y - 4} ${halfW} ${y - 8}`} />
        </g>
      );
    })}
  </g>
);

const PillarWithBananaLeaves = ({ side = 'left' }) => {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 210 560"
      className={`border-pillar border-pillar-${side}`}
      style={isRight ? { transform: 'scaleX(-1)' } : undefined}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`pillarWood-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2A180D" />
          <stop offset="28%" stopColor="#6D452B" />
          <stop offset="52%" stopColor="#8B5A38" />
          <stop offset="78%" stopColor="#52321C" />
          <stop offset="100%" stopColor="#241309" />
        </linearGradient>
        <linearGradient id={`leafLight-${side}`} x1="15%" y1="100%" x2="85%" y2="0%">
          <stop offset="0%" stopColor="#5E7B2E" />
          <stop offset="48%" stopColor="#8CA848" />
          <stop offset="100%" stopColor="#B8C86A" />
        </linearGradient>
        <linearGradient id={`leafMid-${side}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B591B" />
          <stop offset="55%" stopColor="#6B8E35" />
          <stop offset="100%" stopColor="#9AB556" />
        </linearGradient>
        <linearGradient id={`leafDeep-${side}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#243C10" />
          <stop offset="55%" stopColor="#466923" />
          <stop offset="100%" stopColor="#6E8E3B" />
        </linearGradient>
        <filter id={`leafShadow-${side}`} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#1A2C0A" floodOpacity="0.28" />
        </filter>
        <linearGradient id={`bananaRipe-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94B536" />
          <stop offset="28%" stopColor="#F5D547" />
          <stop offset="72%" stopColor="#E6B322" />
          <stop offset="100%" stopColor="#A67408" />
        </linearGradient>
        <linearGradient id={`bananaFresh-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#759E29" />
          <stop offset="35%" stopColor="#DCE04E" />
          <stop offset="80%" stopColor="#C9BA2C" />
          <stop offset="100%" stopColor="#85740A" />
        </linearGradient>
        <linearGradient id={`bananaBud-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9E2442" />
          <stop offset="55%" stopColor="#6E1228" />
          <stop offset="100%" stopColor="#3B0613" />
        </linearGradient>
      </defs>

      {/* Realistic Botanical Banana Leaves (Arati Chettu) */}
      <g filter={`url(#leafShadow-${side})`}>
        {/* Back shadow leaves */}
        <BananaLeaf
          transform="translate(26, 184) rotate(8) scale(0.95, 1.04)"
          fillId={`leafDeep-${side}`}
          opacity={0.92}
        />
        <BananaLeaf
          transform="translate(32, 184) rotate(48) scale(0.88, 0.96)"
          fillId={`leafDeep-${side}`}
          opacity={0.9}
        />

        {/* Mid-layer arching leaves */}
        <BananaLeaf
          transform="translate(20, 185) rotate(-10) scale(0.86, 0.95)"
          fillId={`leafMid-${side}`}
        />
        <BananaLeaf
          transform="translate(30, 184) rotate(32) scale(0.92, 1.02)"
          fillId={`leafMid-${side}`}
        />
        <BananaLeaf
          transform="translate(36, 186) rotate(72) scale(0.92, 0.98)"
          fillId={`leafMid-${side}`}
        />

        {/* Front sunlit olive/yellow-green leaves */}
        <BananaLeaf
          transform="translate(28, 184) rotate(14) scale(0.9, 1.06)"
          fillId={`leafLight-${side}`}
        />
        <BananaLeaf
          transform="translate(34, 186) rotate(56) scale(0.84, 0.92)"
          fillId={`leafLight-${side}`}
        />
        <BananaLeaf
          transform="translate(38, 188) rotate(88) scale(0.76, 0.85)"
          fillId={`leafMid-${side}`}
        />

        {/* Overlapping green shoot/sheaths at base of stems */}
        <path d="M16 186 Q28 158 40 186 Z" fill="#5A7A2C" />
        <path d="M22 186 Q32 166 44 186 Z" fill="#89A447" />
      </g>

      {/* Carved Temple Pillar Capital with Lotus Petals */}
      <rect x="0" y="182" width="76" height="10" rx="2" fill={`url(#pillarWood-${side})`} />
      <rect x="4" y="192" width="66" height="18" rx="2" fill="#4A2C18" />
      {[8, 22, 36, 50].map((x) => (
        <path
          key={x}
          d={`M${x} 210 Q${x + 6} 194 ${x + 12} 210 Z`}
          fill={`url(#pillarWood-${side})`}
          stroke="#2A180D"
          strokeWidth="0.7"
        />
      ))}
      <ellipse cx="34" cy="212" rx="34" ry="5" fill={`url(#pillarWood-${side})`} />

      {/* Main Carved Pillar Shaft */}
      <rect x="6" y="214" width="52" height="316" fill={`url(#pillarWood-${side})`} />
      {/* Carved Rings & Criss-Cross Bands along shaft */}
      {[240, 276, 312, 348, 384, 420, 456, 492].map((y) => (
        <g key={y}>
          <rect x="2" y={y} width="60" height="6" rx="3" fill={`url(#pillarWood-${side})`} />
          <line x1="6" y1={y + 8} x2="58" y2={y + 28} stroke="#2A180D" strokeWidth="1.2" opacity="0.55" />
          <line x1="58" y1={y + 8} x2="6" y2={y + 28} stroke="#2A180D" strokeWidth="1.2" opacity="0.55" />
          <line x1="4" y1={y + 3} x2="60" y2={y + 3} stroke="#D4AF37" strokeWidth="0.5" opacity="0.35" />
        </g>
      ))}

      {/* Pillar Base Pedestal */}
      <rect x="0" y="530" width="70" height="14" rx="2" fill={`url(#pillarWood-${side})`} />
      <rect x="0" y="544" width="78" height="16" rx="2" fill="#361E0F" />

      {/* Realistic Hanging Banana Bunch (Arati Gela) */}
      <g filter={`url(#leafShadow-${side})`}>
        {/* Thick arching green banana stalk */}
        <path
          d="M36 184 Q78 186 90 218 L90 318"
          stroke="#4E7321"
          strokeWidth="5.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M36 184 Q78 186 90 218 L90 318"
          stroke="#88AD42"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* Tier 1 (Top Hand - 6 Curved Bananas) */}
        {[
          { x: 75, y: 218, rot: -26, sc: 0.95 },
          { x: 81, y: 220, rot: -12, sc: 1.0 },
          { x: 88, y: 221, rot: 2, sc: 1.04 },
          { x: 95, y: 220, rot: 16, sc: 1.0 },
          { x: 101, y: 218, rot: 30, sc: 0.94 },
        ].map((b, idx) => (
          <g key={`t1-${idx}`} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.sc})`}>
            <path
              d="M-3 0 C-7 12, -5 28, 3 36 C6 38, 8 36, 7 32 C3 22, 2 10, 3 0 Z"
              fill={`url(#bananaRipe-${side})`}
              stroke="#7A5A0A"
              strokeWidth="0.6"
            />
            <path d="M-1 4 Q-2 18 4 32" stroke="#FFF4B8" strokeWidth="0.8" fill="none" opacity="0.55" />
            <circle cx="5.5" cy="35.5" r="1.1" fill="#422806" />
          </g>
        ))}

        {/* Tier 2 (Middle Hand - 5 Curved Bananas) */}
        {[
          { x: 76, y: 244, rot: -22, sc: 0.92 },
          { x: 83, y: 246, rot: -8, sc: 0.96 },
          { x: 90, y: 247, rot: 6, sc: 0.98 },
          { x: 97, y: 245, rot: 20, sc: 0.92 },
          { x: 102, y: 242, rot: 32, sc: 0.86 },
        ].map((b, idx) => (
          <g key={`t2-${idx}`} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.sc})`}>
            <path
              d="M-3 0 C-7 11, -5 26, 3 33 C6 35, 8 33, 7 29 C3 20, 2 9, 3 0 Z"
              fill={`url(#bananaRipe-${side})`}
              stroke="#7A5A0A"
              strokeWidth="0.6"
            />
            <path d="M-1 4 Q-2 16 4 29" stroke="#FFF4B8" strokeWidth="0.7" fill="none" opacity="0.5" />
            <circle cx="5.5" cy="32.5" r="1.1" fill="#422806" />
          </g>
        ))}

        {/* Tier 3 (Lower Hand - 4 Fresh Yellow-Green Bananas) */}
        {[
          { x: 79, y: 270, rot: -18, sc: 0.85 },
          { x: 86, y: 272, rot: -4, sc: 0.88 },
          { x: 93, y: 272, rot: 10, sc: 0.88 },
          { x: 99, y: 270, rot: 24, sc: 0.82 },
        ].map((b, idx) => (
          <g key={`t3-${idx}`} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.sc})`}>
            <path
              d="M-3 0 C-6 10, -4 23, 3 30 C5.5 32, 7.5 30, 6.5 26 C3 18, 2 8, 3 0 Z"
              fill={`url(#bananaFresh-${side})`}
              stroke="#5A6B12"
              strokeWidth="0.6"
            />
            <circle cx="5" cy="29.5" r="1" fill="#3B2A08" />
          </g>
        ))}

        {/* Tier 4 (Small Bottom Cluster - 3 Greenish Bananas) */}
        {[
          { x: 82, y: 294, rot: -14, sc: 0.74 },
          { x: 89, y: 295, rot: 2, sc: 0.76 },
          { x: 96, y: 294, rot: 16, sc: 0.74 },
        ].map((b, idx) => (
          <g key={`t4-${idx}`} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.sc})`}>
            <path
              d="M-3 0 C-6 9, -4 21, 3 27 C5 29, 7 27, 6 24 C3 16, 2 7, 3 0 Z"
              fill={`url(#bananaFresh-${side})`}
              stroke="#5A6B12"
              strokeWidth="0.6"
            />
            <circle cx="4.8" cy="26.5" r="0.9" fill="#3B2A08" />
          </g>
        ))}

        {/* Maroon Banana Blossom Bud (Arati Puvvu) at Tip */}
        <g transform="translate(90, 316)">
          <path
            d="M0 0 C-9 6, -10 20, 0 30 C10 20, 9 6, 0 0 Z"
            fill={`url(#bananaBud-${side})`}
            stroke="#360410"
            strokeWidth="0.6"
          />
          <path d="M-5 8 Q0 18 5 8" stroke="#D96B84" strokeWidth="0.8" fill="none" opacity="0.6" />
          <path d="M-3 15 Q0 23 3 15" stroke="#D96B84" strokeWidth="0.7" fill="none" opacity="0.55" />
        </g>
      </g>
    </svg>
  );
};

const StandingBrassLamp = ({ side = 'left' }) => (
  <svg
    viewBox="0 0 130 210"
    className={`border-standing-lamp border-lamp-${side}`}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`kuthuBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8C6212" />
        <stop offset="35%" stopColor="#FFE58F" />
        <stop offset="65%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#6E4A08" />
      </linearGradient>
      <radialGradient id={`kuthuAura-${side}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF8C9" stopOpacity="0.95" />
        <stop offset="38%" stopColor="#FFB703" stopOpacity="0.55" />
        <stop offset="72%" stopColor="#FB8500" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#FB8500" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Warm Glowing Aura around Top Oil Bowl */}
    <circle cx="65" cy="48" r="46" fill={`url(#kuthuAura-${side})`} className="lamp-flame-pulse" />

    {/* Flames */}
    <path d="M36 48 Q38 34 40 48 Z" fill="#FFF59D" />
    <path d="M50 45 Q52 29 54 45 Z" fill="#FFF59D" />
    <path d="M63 44 Q65 26 67 44 Z" fill="#FFF59D" />
    <path d="M76 45 Q78 29 80 45 Z" fill="#FFF59D" />
    <path d="M90 48 Q92 34 94 48 Z" fill="#FFF59D" />

    {/* Top Kalash / Peacock Finial */}
    <path d="M65 14 L69 28 L61 28 Z" fill={`url(#kuthuBrass-${side})`} />
    <circle cx="65" cy="31" r="4.5" fill={`url(#kuthuBrass-${side})`} />

    {/* Five-Wick Oil Bowl */}
    <path d="M32 50 Q65 65 98 50 L92 46 L38 46 Z" fill={`url(#kuthuBrass-${side})`} />
    <ellipse cx="65" cy="46" rx="31" ry="4" fill="#F4D06F" />

    {/* Ornate Stem */}
    <rect x="61" y="58" width="8" height="114" fill={`url(#kuthuBrass-${side})`} />
    {[72, 92, 114, 138, 158].map((y) => (
      <ellipse key={y} cx="65" cy={y} rx="9.5" ry="3.5" fill={`url(#kuthuBrass-${side})`} />
    ))}

    {/* Tiered Base */}
    <path d="M44 184 Q65 166 86 184 Z" fill={`url(#kuthuBrass-${side})`} />
    <ellipse cx="65" cy="186" rx="25" ry="5" fill={`url(#kuthuBrass-${side})`} />
    <rect x="36" y="188" width="58" height="8" rx="3" fill={`url(#kuthuBrass-${side})`} />
    <rect x="30" y="196" width="70" height="7" rx="3" fill="#8C6212" />
  </svg>
);

export const RoyalBorderFrame = () => {
  return (
    <div className="royal-border-frame no-print" aria-hidden="true">
      {/* Top Hanging Garlands & Brass Lamps */}
      <HangingGarlandCluster side="left" />
      <HangingGarlandCluster side="right" />

      {/* Left & Right Carved Temple Pillars with Banana Leaves */}
      <PillarWithBananaLeaves side="left" />
      <PillarWithBananaLeaves side="right" />

      {/* Bottom Left & Right Glowing Brass Standing Lamps */}
      <StandingBrassLamp side="left" />
      <StandingBrassLamp side="right" />
    </div>
  );
};
