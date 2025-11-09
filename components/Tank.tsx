
import React from 'react';

interface TankProps {
  fillPercentage: number;
}

const Tank: React.FC<TankProps> = ({ fillPercentage }) => {
  const TANK_ASPECT_WIDTH = 188;
  const TANK_ASPECT_HEIGHT = 160;
  const liquidY = TANK_ASPECT_HEIGHT - (fillPercentage / 100) * TANK_ASPECT_HEIGHT;

  return (
    <div className="z-10 relative">
      <svg
        viewBox={`0 0 ${TANK_ASPECT_WIDTH} ${TANK_ASPECT_HEIGHT}`}
        className="w-full max-w-[250px] aspect-[188/160]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="tank-clip">
            <rect x="0" y="0" width={TANK_ASPECT_WIDTH} height={TANK_ASPECT_HEIGHT} rx="20" />
          </clipPath>
          <linearGradient id="liquid-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FBBF24', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#D97706', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#92400E', stopOpacity: 1 }} />
          </linearGradient>
           <linearGradient id="tank-body-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#64748b' }} />
            <stop offset="100%" style={{ stopColor: '#334155' }} />
          </linearGradient>
           <filter id="inner-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feComponentTransfer in="SourceAlpha">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="3" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feFlood floodColor="#000" floodOpacity="0.4" result="flood" />
            <feComposite in="flood" in2="offsetblur" operator="in" />
            <feComposite in="SourceGraphic" operator="over" />
          </filter>
        </defs>

        {/* Liquid with wave animation */}
        <g clipPath="url(#tank-clip)">
          <g style={{ transform: `translateY(${liquidY}px)` }}>
            {/* The main body of the liquid */}
            <rect x="0" y="0" width={TANK_ASPECT_WIDTH} height={TANK_ASPECT_HEIGHT} fill="url(#liquid-gradient)" />
            
            {/* Animated waves */}
            <path
              className="animate-wave"
              d={`M0,10 C100,0 100,20 ${TANK_ASPECT_WIDTH},10 L${TANK_ASPECT_WIDTH},${TANK_ASPECT_HEIGHT} L0,${TANK_ASPECT_HEIGHT} Z`}
              fill="url(#liquid-gradient)"
              style={{ width: `${TANK_ASPECT_WIDTH * 2}px`, opacity: 0.5 }}
            />
            <path
              className="animate-wave-reverse"
              d={`M0,10 C100,20 100,0 ${TANK_ASPECT_WIDTH},10 L${TANK_ASPECT_WIDTH},${TANK_ASPECT_HEIGHT} L0,${TANK_ASPECT_HEIGHT} Z`}
              fill="url(#liquid-gradient)"
              style={{ width: `${TANK_ASPECT_WIDTH * 2}px`, opacity: 0.3 }}
            />
          </g>
        </g>

        {/* Tank Body */}
        <rect
          x="0"
          y="0"
          width={TANK_ASPECT_WIDTH}
          height={TANK_ASPECT_HEIGHT}
          rx="20"
          fill="url(#tank-body-gradient)"
          stroke="#475569"
          strokeWidth="4"
          style={{filter: 'url(#inner-shadow)'}}
        />

        {/* Tank Caps */}
        <circle cx={TANK_ASPECT_WIDTH * 0.25} cy="10" r="8" fill="#334155" stroke="#1e293b" strokeWidth="2" />
        <circle cx={TANK_ASPECT_WIDTH * 0.75} cy="10" r="8" fill="#334155" stroke="#1e293b" strokeWidth="2" />
      </svg>
    </div>
  );
};

export default Tank;
