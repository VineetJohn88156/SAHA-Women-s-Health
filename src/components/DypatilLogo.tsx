import React from 'react';

interface DypatilLogoProps {
  className?: string;
  variant?: 'compact' | 'full' | 'header' | 'landscape';
}

export const DypatilLogoImage: React.FC<{ className?: string }> = ({ className = "h-12" }) => {
  return (
    <svg
      viewBox="0 0 500 350"
      className={`${className} w-auto drop-shadow-sm transition-transform hover:scale-102`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Gold/Bronze Frame Background */}
      <rect x="0" y="0" width="500" height="350" fill="#b59141" rx="8" />

      {/* Inner White Rounded Card */}
      <rect
        x="18"
        y="18"
        width="464"
        height="314"
        fill="#ffffff"
        rx="22"
        stroke="#b59141"
        strokeWidth="3"
      />

      {/* DPU Text */}
      <text
        x="250"
        y="125"
        fontFamily="'Times New Roman', Times, serif"
        fontWeight="900"
        fontSize="105"
        fill="#8b181b"
        textAnchor="middle"
        letterSpacing="-3"
      >
        DPU
      </text>

      {/* Golden Swooshes over the D */}
      <path
        d="M 125 108 C 145 75, 195 70, 205 92 C 190 102, 140 105, 125 108 Z"
        fill="#c39d42"
        opacity="0.95"
      />
      <path
        d="M 120 122 C 140 88, 190 82, 200 105 C 185 115, 135 118, 120 122 Z"
        fill="#c39d42"
        opacity="0.95"
      />

      {/* Line - DR. D.Y. PATIL - */}
      <line x1="50" y1="162" x2="135" y2="162" stroke="#0e2a53" strokeWidth="3" />
      <text
        x="250"
        y="170"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="22"
        fill="#0e2a53"
        textAnchor="middle"
        letterSpacing="2"
      >
        DR. D.Y. PATIL
      </text>
      <line x1="365" y1="162" x2="450" y2="162" stroke="#0e2a53" strokeWidth="3" />

      {/* MEDICAL COLLEGE */}
      <text
        x="250"
        y="210"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="34"
        fill="#8b181b"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        MEDICAL COLLEGE
      </text>

      {/* HOSPITAL & RESEARCH CENTRE */}
      <text
        x="250"
        y="242"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="20"
        fill="#0e2a53"
        textAnchor="middle"
        letterSpacing="1.5"
      >
        HOSPITAL & RESEARCH CENTRE
      </text>

      {/* ( A Unit of Dr. D.Y. Patil Vidyapeeth, Pune ) */}
      <text
        x="250"
        y="268"
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="15"
        fill="#8b181b"
        textAnchor="middle"
      >
        ( A Unit of Dr. D.Y. Patil Vidyapeeth, Pune )
      </text>

      {/* Line - PIMPRI, PUNE - */}
      <line x1="50" y1="288" x2="160" y2="288" stroke="#b59141" strokeWidth="2.5" />
      <text
        x="250"
        y="294"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="18"
        fill="#0e2a53"
        textAnchor="middle"
        letterSpacing="3"
      >
        PIMPRI, PUNE
      </text>
      <line x1="340" y1="288" x2="450" y2="288" stroke="#b59141" strokeWidth="2.5" />
    </svg>
  );
};

export const DypatilLogo: React.FC<DypatilLogoProps> = ({
  className = '',
  variant = 'compact',
}) => {
  if (variant === 'header' || variant === 'landscape') {
    return (
      <div className={`flex items-center space-x-3 ${className}`}>
        {/* Render the full official landscape emblem logo image */}
        <DypatilLogoImage className="h-12 sm:h-14 md:h-16" />
      </div>
    );
  }

  if (variant === 'full') {
    return <DypatilLogoImage className="h-44 sm:h-52" />;
  }

  // Default Compact logo badge
  return <DypatilLogoImage className="h-10 sm:h-12" />;
};
