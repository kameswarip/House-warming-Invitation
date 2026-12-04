import React from 'react';

/**
 * Lord Ganesha Silhouette Motif
 * Auspicious representation with modak, trunk and radiant halo
 */
export const GaneshaMotif = ({ className = "w-16 h-16", size = 64 }) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    className={`traditional-motif ganesha-motif ${className}`}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Lord Ganesha"
  >
    <defs>
      <radialGradient id="ganeshaGoldGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#FFF2B2" />
        <stop offset="35%" stopColor="#E5B942" />
        <stop offset="70%" stopColor="#C59324" />
        <stop offset="100%" stopColor="#8C6212" />
      </radialGradient>
      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Radiant Halo / Prabha */}
    <circle cx="50" cy="50" r="46" fill="none" stroke="url(#ganeshaGoldGrad)" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.6" />
    <circle cx="50" cy="50" r="42" fill="none" stroke="url(#ganeshaGoldGrad)" strokeWidth="0.8" opacity="0.4" />
    
    {/* Crown / Mukuta */}
    <path
      d="M44 14 L50 6 L56 14 L53 22 L47 22 Z"
      fill="url(#ganeshaGoldGrad)"
      filter="url(#goldGlow)"
    />
    <circle cx="50" cy="11" r="1.5" fill="#FFF2B2" />

    {/* Tilak / Namam on Forehead */}
    <path
      d="M48 24 Q50 20 52 24 L50 29 Z"
      fill="#8B1E3F"
    />
    <circle cx="50" cy="27" r="1.2" fill="#E5B942" />

    {/* Left Ear */}
    <path
      d="M39 26 C26 26, 24 40, 36 45 C38 41, 38 32, 39 26 Z"
      fill="url(#ganeshaGoldGrad)"
    />
    
    {/* Right Ear */}
    <path
      d="M61 26 C74 26, 76 40, 64 45 C62 41, 62 32, 61 26 Z"
      fill="url(#ganeshaGoldGrad)"
    />

    {/* Head & Face Contour */}
    <ellipse cx="50" cy="33" rx="12" ry="10" fill="url(#ganeshaGoldGrad)" />

    {/* Curved Trunk with Modak / Laddoo */}
    <path
      d="M48 37 C48 48, 42 54, 46 62 C48 66, 55 67, 59 64 C62 61, 61 56, 56 56 C53 56, 52 59, 54 60 C55 60.5, 56 60, 56 59 C54 58, 51 54, 52 48 C53 43, 52 38, 52 37 Z"
      fill="url(#ganeshaGoldGrad)"
    />
    {/* Modak on trunk tip */}
    <circle cx="58" cy="58" r="3" fill="#FFE58F" stroke="#C59324" strokeWidth="0.5" />

    {/* Tusk (Ekadanta) */}
    <path d="M44 38 L38 41 L43 42 Z" fill="#FFFDF9" />
    <path d="M56 38 L58 40 L56 41 Z" fill="#FFFDF9" />

    {/* Big Belly (Lambodara) and seating pose */}
    <path
      d="M34 50 C28 58, 30 75, 42 80 C50 83, 62 82, 68 74 C72 68, 72 58, 66 50 C62 60, 38 60, 34 50 Z"
      fill="url(#ganeshaGoldGrad)"
      opacity="0.95"
    />

    {/* Crossed Legs (Padmasana) */}
    <path
      d="M25 76 C30 70, 42 75, 50 78 C58 75, 70 70, 75 76 C70 86, 30 86, 25 76 Z"
      fill="url(#ganeshaGoldGrad)"
    />

    {/* Little Mouse (Mushika) silhouette at base */}
    <path
      d="M68 83 C71 83, 73 81, 75 83 C76 84, 75 86, 73 86 C70 86, 68 85, 68 83 Z"
      fill="#C59324"
    />
    <path d="M75 84 Q78 83 80 87" stroke="#C59324" strokeWidth="0.6" fill="none" />
  </svg>
);

/**
 * Auspicious Kalash Motif
 * Traditional vessel with coconut, mango leaves, swastik and sacred thread
 */
export const KalashMotif = ({ className = "w-14 h-14", size = 56 }) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    className={`traditional-motif kalash-motif ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Auspicious Kalash"
  >
    <defs>
      <linearGradient id="kalashGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF4BD" />
        <stop offset="30%" stopColor="#E5B942" />
        <stop offset="70%" stopColor="#B38018" />
        <stop offset="100%" stopColor="#7E560A" />
      </linearGradient>
      <linearGradient id="mangoLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#68D391" />
        <stop offset="50%" stopColor="#2F855A" />
        <stop offset="100%" stopColor="#1C4532" />
      </linearGradient>
      <linearGradient id="coconutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9C6B3E" />
        <stop offset="50%" stopColor="#653E1B" />
        <stop offset="100%" stopColor="#3F220B" />
      </linearGradient>
    </defs>

    {/* Coconut (Nariyal) */}
    <path
      d="M50 8 C40 22, 42 34, 50 36 C58 34, 60 22, 50 8 Z"
      fill="url(#coconutGrad)"
      stroke="#512E11"
      strokeWidth="1"
    />
    {/* Coconut Tilak / Vibhuti */}
    <line x1="46" y1="22" x2="54" y2="22" stroke="#FFFDF9" strokeWidth="1" />
    <line x1="46" y1="24" x2="54" y2="24" stroke="#FFFDF9" strokeWidth="1" />
    <circle cx="50" cy="23" r="0.9" fill="#C53030" />

    {/* Mango Leaves (5 Auspicious Leaves spreading outwards) */}
    <path d="M50 34 C36 24, 22 28, 25 38 C32 40, 44 38, 50 34 Z" fill="url(#mangoLeafGrad)" />
    <path d="M50 34 C64 24, 78 28, 75 38 C68 40, 56 38, 50 34 Z" fill="url(#mangoLeafGrad)" />
    <path d="M50 34 C38 18, 30 16, 32 26 C36 32, 45 34, 50 34 Z" fill="url(#mangoLeafGrad)" opacity="0.9" />
    <path d="M50 34 C62 18, 70 16, 68 26 C64 32, 55 34, 50 34 Z" fill="url(#mangoLeafGrad)" opacity="0.9" />
    <path d="M50 34 C47 16, 50 12, 53 16 C55 24, 52 32, 50 34 Z" fill="url(#mangoLeafGrad)" opacity="0.95" />

    {/* Kalash Rim / Neck */}
    <ellipse cx="50" cy="37" rx="14" ry="4" fill="url(#kalashGold)" stroke="#996515" strokeWidth="0.8" />
    <rect x="42" y="38" width="16" height="5" fill="url(#kalashGold)" stroke="#996515" strokeWidth="0.8" />

    {/* Main Pot Body (Ghatam) */}
    <path
      d="M42 42 C28 46, 24 74, 50 78 C76 74, 72 46, 58 42 Z"
      fill="url(#kalashGold)"
      stroke="#8C6212"
      strokeWidth="1"
    />

    {/* Auspicious Red Swastika / Om on Kalash */}
    <g transform="translate(42, 50) scale(0.16)" fill="#8B1E3F">
      <path d="M50 0 L50 40 L10 40 L10 20 L30 20 L30 0 Z" />
      <path d="M100 50 L60 50 L60 10 L80 10 L80 30 L100 30 Z" />
      <path d="M50 100 L50 60 L90 60 L90 80 L70 80 L70 100 Z" />
      <path d="M0 50 L40 50 L40 90 L20 90 L20 70 L0 70 Z" />
      <circle cx="25" cy="25" r="4" />
      <circle cx="75" cy="25" r="4" />
      <circle cx="75" cy="75" r="4" />
      <circle cx="25" cy="75" r="4" />
    </g>

    {/* Sacred Moli Thread wrapped around the neck */}
    <path d="M42 43 Q50 46 58 43" stroke="#C53030" strokeWidth="1.8" fill="none" strokeDasharray="2 1" />
    <path d="M43 45 Q50 48 57 45" stroke="#ED8936" strokeWidth="1.2" fill="none" />

    {/* Kalash Base Pedestal */}
    <path d="M38 78 L34 85 L66 85 L62 78 Z" fill="url(#kalashGold)" stroke="#996515" strokeWidth="0.8" />
    <ellipse cx="50" cy="85" rx="16" ry="3" fill="url(#kalashGold)" stroke="#996515" strokeWidth="0.8" />
  </svg>
);

/**
 * Traditional Mango Leaves and Marigold Toran
/**
 * Traditional Banthi Puvvula Thoranam (Marigold & Mango Leaf Garland)
 * Auspicious doorway hanging banner with realistic layered marigold flowers & mango leaves
 */
const MarigoldFlower = ({ cx, cy, r = 13, variant = 'orange' }) => {
  const isOrange = variant === 'orange';
  const outerGrad = isOrange ? 'url(#banthiOrangeOuter)' : 'url(#banthiYellowOuter)';
  const innerGrad = isOrange ? 'url(#banthiOrangeInner)' : 'url(#banthiYellowInner)';
  const centerColor = isOrange ? '#B83200' : '#D97706';

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Outer ruffled marigold petals (12 petals) */}
      {Array.from({ length: 12 }).map((_, idx) => (
        <ellipse
          key={`o-${idx}`}
          cx="0"
          cy={-r * 0.56}
          rx={r * 0.28}
          ry={r * 0.48}
          fill={outerGrad}
          transform={`rotate(${idx * 30})`}
        />
      ))}
      {/* Middle dense ruffled petals (10 petals offset) */}
      {Array.from({ length: 10 }).map((_, idx) => (
        <ellipse
          key={`m-${idx}`}
          cx="0"
          cy={-r * 0.36}
          rx={r * 0.24}
          ry={r * 0.38}
          fill={innerGrad}
          transform={`rotate(${idx * 36 + 18})`}
        />
      ))}
      {/* Inner tight floret crown */}
      <circle cx="0" cy="0" r={r * 0.36} fill={innerGrad} />
      <circle cx="0" cy="0" r={r * 0.18} fill={centerColor} opacity="0.85" />
    </g>
  );
};

const MangoLeafPair = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Left tilted mango leaf */}
    <g transform="rotate(-14)">
      <path
        d="M0,0 C-8,12 -10,32 0,48 C10,32 8,12 0,0 Z"
        fill="url(#toranLeafDark)"
        stroke="#163B22"
        strokeWidth="0.6"
      />
      <path d="M0,2 Q0,24 0,45" stroke="#81C784" strokeWidth="0.8" opacity="0.7" fill="none" />
    </g>
    {/* Right tilted mango leaf */}
    <g transform="rotate(14)">
      <path
        d="M0,0 C-8,12 -10,32 0,48 C10,32 8,12 0,0 Z"
        fill="url(#toranLeafBright)"
        stroke="#1B4D2B"
        strokeWidth="0.6"
      />
      <path d="M0,2 Q0,24 0,45" stroke="#A5D6A7" strokeWidth="0.8" opacity="0.7" fill="none" />
    </g>
  </g>
);

export const MangoToran = ({ className = "w-full" }) => {
  const swagCount = 6;
  const swagWidth = 1200 / swagCount; // 200 per swag

  return (
    <div className={`mango-toran-container overflow-hidden w-100 ${className}`}>
      <svg
        viewBox="0 0 1200 108"
        preserveAspectRatio="xMidYMin slice"
        className="w-100 d-block"
        style={{ height: 'auto', minHeight: '68px', maxHeight: '105px' }}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Traditional Banthi Puvvula Thoranam"
      >
        <defs>
          <linearGradient id="toranLeafDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#43A047" />
            <stop offset="55%" stopColor="#2E7D32" />
            <stop offset="100%" stopColor="#1B5E20" />
          </linearGradient>
          <linearGradient id="toranLeafBright" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#66BB6A" />
            <stop offset="55%" stopColor="#388E3C" />
            <stop offset="100%" stopColor="#1B5E20" />
          </linearGradient>
          <radialGradient id="banthiOrangeOuter" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FF9E00" />
            <stop offset="65%" stopColor="#F4511E" />
            <stop offset="100%" stopColor="#BF360C" />
          </radialGradient>
          <radialGradient id="banthiOrangeInner" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFD180" />
            <stop offset="55%" stopColor="#FF6D00" />
            <stop offset="100%" stopColor="#D84315" />
          </radialGradient>
          <radialGradient id="banthiYellowOuter" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFF176" />
            <stop offset="65%" stopColor="#FFB300" />
            <stop offset="100%" stopColor="#E65100" />
          </radialGradient>
          <radialGradient id="banthiYellowInner" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFDE7" />
            <stop offset="55%" stopColor="#FDD835" />
            <stop offset="100%" stopColor="#F57F17" />
          </radialGradient>
          <filter id="thoranShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#4A2500" floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter="url(#thoranShadow)">
          {/* Top Green & Gold String */}
          <line x1="0" y1="6" x2="1200" y2="6" stroke="#2E7D32" strokeWidth="3.5" />

          {/* 6 Festive Banthi Puvvula Swags across the width */}
          {Array.from({ length: swagCount }).map((_, sIdx) => {
            const startX = sIdx * swagWidth;
            const steps = 11; // 11 densely packed flowers along each swag curve

            return (
              <g key={`swag-${sIdx}`}>
                {/* Mango leaves tucked along the swag */}
                {[0.18, 0.38, 0.5, 0.62, 0.82].map((t, lIdx) => {
                  const lx = startX + t * swagWidth;
                  const ly = 12 + Math.sin(t * Math.PI) * 36;
                  return <MangoLeafPair key={`leaf-${lIdx}`} x={lx} y={ly} scale={0.92} />;
                })}

                {/* Densely strung Marigold (Banthi) Flowers along parabolic swag */}
                {Array.from({ length: steps }).map((__, fIdx) => {
                  const t = (fIdx + 0.5) / steps;
                  const fx = startX + t * swagWidth;
                  const fy = 12 + Math.sin(t * Math.PI) * 38;
                  // Classic alternating yellow & orange pattern
                  const variant = (fIdx + sIdx) % 3 === 0 ? 'orange' : 'yellow';
                  const r = t > 0.35 && t < 0.65 ? 14 : 12.5;
                  return (
                    <MarigoldFlower
                      key={`fl-${fIdx}`}
                      cx={fx}
                      cy={fy}
                      r={r}
                      variant={variant}
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Vertical Marigold & Mango Leaf Drops (Kuchulu) at Swag Tie Points */}
          {Array.from({ length: swagCount + 1 }).map((_, kIdx) => {
            const kx = kIdx * swagWidth;
            return (
              <g key={`drop-${kIdx}`}>
                <MangoLeafPair x={kx} y={14} scale={1.05} />
                <MarigoldFlower cx={kx} cy={14} r={14} variant="orange" />
                <MarigoldFlower cx={kx} cy={36} r={12.5} variant="yellow" />
                <MarigoldFlower cx={kx} cy={56} r={11.5} variant="orange" />
                {/* Red Kumkum/Rosebud tassel at tip */}
                <circle cx={kx} cy={71} r={4.5} fill="#C62828" />
                <path d={`M${kx - 4},74 Q${kx},86 ${kx + 4},74 Z`} fill="#E53935" />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/**
 * Traditional Glowing Brass Diya (Oil Lamp)
 * Features warm animated flickering flame
 */
export const DiyaMotif = ({ className = "w-12 h-12", size = 48 }) => (
  <svg
    viewBox="0 0 80 80"
    width={size}
    height={size}
    className={`diya-motif ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <radialGradient id="flameInner" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="40%" stopColor="#FFF475" />
        <stop offset="80%" stopColor="#FF8F00" />
        <stop offset="100%" stopColor="#D84315" />
      </radialGradient>
      <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(255, 215, 0, 0.6)" />
        <stop offset="50%" stopColor="rgba(255, 140, 0, 0.25)" />
        <stop offset="100%" stopColor="rgba(255, 140, 0, 0)" />
      </radialGradient>
      <linearGradient id="brassLamp" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE082" />
        <stop offset="50%" stopColor="#FFB300" />
        <stop offset="100%" stopColor="#B26A00" />
      </linearGradient>
    </defs>

    {/* Radiant Glow Behind Flame */}
    <circle cx="40" cy="28" r="24" fill="url(#diyaGlow)" className="diya-glow-pulse" />

    {/* Animated Flame */}
    <g className="diya-flame-anim">
      {/* Outer Flame */}
      <path
        d="M40 10 C32 22, 34 32, 40 36 C46 32, 48 22, 40 10 Z"
        fill="url(#flameInner)"
      />
      {/* Inner Pure White Flame Core */}
      <path
        d="M40 20 C37 26, 38 32, 40 34 C42 32, 43 26, 40 20 Z"
        fill="#FFFFFF"
        opacity="0.85"
      />
    </g>

    {/* Cotton Wick tip */}
    <line x1="40" y1="36" x2="40" y2="39" stroke="#424242" strokeWidth="2" strokeLinecap="round" />

    {/* Brass Diya Bowl */}
    <path
      d="M20 40 C14 40, 16 54, 40 56 C64 54, 66 40, 60 40 C52 46, 28 46, 20 40 Z"
      fill="url(#brassLamp)"
      stroke="#8D4C00"
      strokeWidth="1"
    />
    {/* Diya Rim */}
    <ellipse cx="40" cy="40" rx="20" ry="3.5" fill="#FFE082" stroke="#B26A00" strokeWidth="0.8" />

    {/* Ornate Stem & Pedestal */}
    <path d="M37 55 L35 66 L45 66 L43 55 Z" fill="url(#brassLamp)" />
    <ellipse cx="40" cy="68" rx="14" ry="4" fill="url(#brassLamp)" stroke="#8D4C00" strokeWidth="0.8" />
  </svg>
);

/**
 * Royal Lotus Motif
 * Layered blossoming pink & golden petals
 */
export const LotusMotif = ({ className = "w-10 h-10", size = 40 }) => (
  <svg
    viewBox="0 0 100 70"
    width={size}
    height={size * 0.7}
    className={`lotus-motif ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="lotusPink" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FED7E2" />
        <stop offset="40%" stopColor="#F687B3" />
        <stop offset="100%" stopColor="#9B2C2C" />
      </linearGradient>
      <linearGradient id="lotusGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF2B2" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8C6212" />
      </linearGradient>
    </defs>

    {/* Outer Left & Right Petals */}
    <path d="M50 56 C30 52, 10 44, 4 28 C15 28, 35 44, 50 56 Z" fill="url(#lotusPink)" opacity="0.85" />
    <path d="M50 56 C70 52, 90 44, 96 28 C85 28, 65 44, 50 56 Z" fill="url(#lotusPink)" opacity="0.85" />

    {/* Mid Petals */}
    <path d="M50 56 C32 46, 18 32, 20 16 C34 22, 45 42, 50 56 Z" fill="url(#lotusPink)" />
    <path d="M50 56 C68 46, 82 32, 80 16 C66 22, 55 42, 50 56 Z" fill="url(#lotusPink)" />

    {/* Inner Central Petals */}
    <path d="M50 56 C40 38, 34 20, 42 6 C48 18, 50 44, 50 56 Z" fill="url(#lotusPink)" />
    <path d="M50 56 C60 38, 66 20, 58 6 C52 18, 50 44, 50 56 Z" fill="url(#lotusPink)" />

    {/* Center Bud */}
    <path d="M50 56 C47 40, 47 18, 50 4 C53 18, 53 40, 50 56 Z" fill="url(#lotusGold)" />

    {/* Golden Base */}
    <ellipse cx="50" cy="58" rx="14" ry="3.5" fill="url(#lotusGold)" />
  </svg>
);

/**
 * Ornate Golden Temple Archway Header
 * Traditional South & North Indian temple jharokha with kalash crown and hanging bells
 */
export const TempleArch = ({ children, title = "" }) => (
  <div className="temple-arch-wrapper position-relative">
    <div className="temple-arch-top text-center">
      <svg
        viewBox="0 0 800 120"
        className="temple-arch-svg w-100"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="archGoldFoil" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#AA771C" />
            <stop offset="25%" stopColor="#FCF6BA" />
            <stop offset="50%" stopColor="#B38728" />
            <stop offset="75%" stopColor="#FCF6BA" />
            <stop offset="100%" stopColor="#AA771C" />
          </linearGradient>
        </defs>

        {/* Outer Arch Border */}
        <path
          d="M 50 115 L 50 70 C 50 20, 200 8, 400 8 C 600 8, 750 20, 750 70 L 750 115"
          fill="none"
          stroke="url(#archGoldFoil)"
          strokeWidth="3.5"
        />

        {/* Inner Intricate Filigree Line */}
        <path
          d="M 65 115 L 65 72 C 65 30, 210 18, 400 18 C 590 18, 735 30, 735 72 L 735 115"
          fill="none"
          stroke="url(#archGoldFoil)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Crown Finial / Kalash atop the arch */}
        <g transform="translate(385, 0)">
          <path d="M15 0 L20 8 L10 8 Z" fill="url(#archGoldFoil)" />
          <circle cx="15" cy="11" r="3" fill="url(#archGoldFoil)" />
          <path d="M8 15 C8 12, 22 12, 22 15 L20 22 L10 22 Z" fill="url(#archGoldFoil)" />
        </g>

        {/* Hanging Brass Bells (Ghanti) on left and right */}
        <g transform="translate(100, 45)">
          <line x1="0" y1="0" x2="0" y2="35" stroke="url(#archGoldFoil)" strokeWidth="1.2" />
          <path d="M -6 35 C -6 35, -9 50, 0 52 C 9 50, 6 35, 6 35 Z" fill="url(#archGoldFoil)" />
          <circle cx="0" cy="54" r="2" fill="#FFE082" />
        </g>
        <g transform="translate(700, 45)">
          <line x1="0" y1="0" x2="0" y2="35" stroke="url(#archGoldFoil)" strokeWidth="1.2" />
          <path d="M -6 35 C -6 35, -9 50, 0 52 C 9 50, 6 35, 6 35 Z" fill="url(#archGoldFoil)" />
          <circle cx="0" cy="54" r="2" fill="#FFE082" />
        </g>
      </svg>
    </div>
    {children}
  </div>
);

/**
 * Royal Gold Corner Ornaments for cards & borders
 */
export const OrnateCorner = ({ position = "top-left" }) => {
  let transform = "";
  if (position === "top-right") transform = "scale(-1, 1)";
  if (position === "bottom-left") transform = "scale(1, -1)";
  if (position === "bottom-right") transform = "scale(-1, -1)";

  return (
    <svg
      viewBox="0 0 60 60"
      width="44"
      height="44"
      className={`ornate-corner position-absolute ${position}`}
      style={{ transform }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cornerGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE58F" />
          <stop offset="50%" stopColor="#C59324" />
          <stop offset="100%" stopColor="#8C6212" />
        </linearGradient>
      </defs>
      <path
        d="M2 58 L2 18 C2 9, 9 2, 18 2 L58 2"
        fill="none"
        stroke="url(#cornerGoldGrad)"
        strokeWidth="2.5"
      />
      <path
        d="M7 54 L7 20 C7 13, 13 7, 20 7 L54 7"
        fill="none"
        stroke="url(#cornerGoldGrad)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <path
        d="M14 14 C20 18, 22 28, 14 34 C12 26, 10 20, 14 14 Z"
        fill="url(#cornerGoldGrad)"
      />
      <circle cx="9" cy="9" r="2.5" fill="#FFE58F" />
      <circle cx="3" cy="3" r="2" fill="#C59324" />
    </svg>
  );
};

/**
 * Traditional Rangoli / Mandala Section Divider
 */
export const RangoliDivider = ({ className = "my-4" }) => (
  <div className={`d-flex align-items-center justify-content-center text-center ${className}`}>
    <div className="gold-divider-line flex-grow-1" />
    <div className="mx-3 d-inline-flex align-items-center gap-2">
      <LotusMotif size={24} />
      <span className="gold-flourish">✦ ॐ ✦</span>
      <LotusMotif size={24} />
    </div>
    <div className="gold-divider-line flex-grow-1" />
  </div>
);
