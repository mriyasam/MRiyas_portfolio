import React from 'react';

interface PmpLogoProps {
  className?: string;
  size?: number | string;
  showGlow?: boolean;
}

export const PmpLogo: React.FC<PmpLogoProps> = ({ 
  className = "w-16 h-16", 
  size, 
  showGlow = false 
}) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <div 
      className={`relative inline-flex items-center justify-center shrink-0 group ${className}`}
      style={style}
      title="Project Management Professional (PMP®) Certified - PMI"
    >
      {showGlow && (
        <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-md group-hover:bg-purple-500/40 transition-all duration-300" />
      )}
      
      {/* SVG Vector Badge recreating the exact PMI PMP Badge */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full relative z-10 drop-shadow-lg select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="pmpBgGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2e1554" />
            <stop offset="85%" stopColor="#1e0c38" />
            <stop offset="100%" stopColor="#150727" />
          </radialGradient>
          
          {/* Top text arc path */}
          <path
            id="topTextArc"
            d="M 28 100 A 72 72 0 0 1 172 100"
            fill="none"
          />
          {/* Bottom text arc path */}
          <path
            id="bottomTextArc"
            d="M 32 105 A 72 72 0 0 0 168 105"
            fill="none"
          />
          
          <pattern id="diagStripes" width="4" height="4" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="4" stroke="#ffffff" strokeWidth="1.5" />
          </pattern>
        </defs>

        {/* Outer subtle edge ring */}
        <circle cx="100" cy="100" r="97" fill="none" stroke="#6b21a8" strokeWidth="1.5" opacity="0.6" />
        <circle cx="100" cy="100" r="95" fill="url(#pmpBgGrad)" />

        {/* Top curved text: PROJECT MANAGEMENT */}
        <text fill="#ffffff" fontSize="11" fontWeight="800" letterSpacing="0.22em">
          <textPath href="#topTextArc" startOffset="50%" textAnchor="middle">
            PROJECT MANAGEMENT
          </textPath>
        </text>

        {/* Central Pill for PMP® */}
        <g transform="translate(100, 74)">
          <rect
            x="-42"
            y="-18"
            width="84"
            height="36"
            rx="12"
            fill="#c084fc"
            className="filter drop-shadow"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fill="#110726"
            fontSize="21"
            fontWeight="900"
            letterSpacing="0.03em"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            PMP<tspan fontSize="12" dy="-7">®</tspan>
          </text>
        </g>

        {/* Subtitle: Professional Certification */}
        <text
          x="100"
          y="116"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="0.02em"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          Professional Certification
        </text>

        {/* PMI Logo at the bottom center */}
        <g transform="translate(84, 134)">
          {/* P in Cyan */}
          <path d="M0 0 H9 C13 0, 15 2, 15 6 C15 10, 13 12, 9 12 H4 V20 H0 V0 Z M4 4 V8 H8 C10 8, 11 7, 11 6 C11 5, 10 4, 8 4 H4 Z" fill="#38bdf8" />
          
          {/* M box in Coral/Orange with geometric stripes */}
          <g transform="translate(17, 0)">
            <rect x="0" y="0" width="15" height="20" rx="1" fill="#ea580c" />
            <path d="M0 0 L7.5 10 L15 0 H11 L7.5 5.5 L4 0 Z" fill="#fdba74" />
            <line x1="2" y1="13" x2="13" y2="13" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1 1.5" />
            <line x1="2" y1="16" x2="13" y2="16" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1 1.5" />
          </g>

          {/* I in Cyan */}
          <g transform="translate(35, 0)">
            <rect x="0" y="0" width="4" height="20" fill="#38bdf8" />
            <circle cx="2" cy="-3" r="1.8" fill="#38bdf8" />
          </g>
        </g>

        {/* Bottom curved text: PROFESSIONAL */}
        <text fill="#ffffff" fontSize="10.5" fontWeight="800" letterSpacing="0.25em">
          <textPath href="#bottomTextArc" startOffset="50%" textAnchor="middle">
            PROFESSIONAL
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default PmpLogo;
