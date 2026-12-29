import React from 'react';

export default function BadgeClasp({ bailGroupRef, wireGroupRef, bailLen }) {
  return (
    <>
      {/* JOINT 1: Vertical woven fabric extension below V-junction -> chrome D-bail & machined swivel hub */}
      <div
        ref={bailGroupRef}
        style={{ transformOrigin: '50% 6px' }}
        className="absolute top-0 left-1/2 -ml-[20px] w-[40px] z-30 flex flex-col items-center pointer-events-none will-change-transform"
      >
        <div className="lanyard-fabric-stub relative w-[19px] h-[34px] rounded-b-[2.5px] shadow-sm flex flex-col justify-between items-center py-[5px] border-x border-black/35">
          <span
            className="w-full h-[6px] -mt-[5px] bg-gradient-to-br from-black/45 via-transparent to-white/10"
            aria-hidden="true"
          />
          <div className="w-[14px] space-y-[2.5px]">
            <span className="block w-full h-px bg-white/18 border-t border-dashed border-white/25" />
            <span className="block w-full h-px bg-black/45" />
          </div>
        </div>

        <svg width="40" height="34" viewBox="0 0 36 32" className="-mt-[4px] overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="chromeBailDetailed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="22%" stopColor="#BABAB7" />
              <stop offset="48%" stopColor="#F2F2F0" />
              <stop offset="76%" stopColor="#6D6D6A" />
              <stop offset="100%" stopColor="#D2D2CE" />
            </linearGradient>
            <linearGradient id="chromeSwivelDetailed" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5D5D5A" />
              <stop offset="28%" stopColor="#FAFAFA" />
              <stop offset="56%" stopColor="#B0B0AC" />
              <stop offset="84%" stopColor="#595956" />
              <stop offset="100%" stopColor="#8F8F8B" />
            </linearGradient>
            <filter id="detailedMetalShadow" x="-40%" y="-20%" width="180%" height="180%">
              <feDropShadow dx="3" dy="4" stdDeviation="2.2" floodColor="#080808" floodOpacity="0.18" />
            </filter>
          </defs>

          <rect
            x="7"
            y="1.5"
            width="22"
            height="3.4"
            rx="1.5"
            fill="url(#chromeSwivelDetailed)"
            stroke="#555552"
            strokeWidth="0.45"
          />
          <path
            d="M 8.0 3.2 L 28.0 3.2 C 30.0 3.2 30.8 5.0 30.1 7.4 L 27.2 15.8 C 26.3 18.4 22.8 20.3 18 20.3 C 13.2 20.3 9.7 18.4 8.8 15.8 L 5.9 7.4 C 5.2 5.0 6.0 3.2 8.0 3.2 Z"
            fill="none"
            stroke="url(#chromeBailDetailed)"
            strokeWidth="3.0"
            strokeLinejoin="round"
            filter="url(#detailedMetalShadow)"
          />
          <path
            d="M 8.0 6.8 L 10.5 14.8 C 11.2 17.1 14.2 18.7 18 18.7"
            fill="none"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <rect
            x="13.0"
            y="18.8"
            width="10.0"
            height="3.5"
            rx="1.4"
            fill="url(#chromeSwivelDetailed)"
            stroke="#52524F"
            strokeWidth="0.55"
            filter="url(#detailedMetalShadow)"
          />
          <rect
            x="14.0"
            y="21.8"
            width="8.0"
            height="6.8"
            rx="2.2"
            fill="url(#chromeSwivelDetailed)"
            stroke="#50504D"
            strokeWidth="0.55"
            filter="url(#detailedMetalShadow)"
          />
          <line x1="14.6" y1="24.8" x2="21.4" y2="24.8" stroke="rgba(25,25,25,0.45)" strokeWidth="0.85" />
          <line x1="14.8" y1="25.8" x2="21.2" y2="25.8" stroke="rgba(255,255,255,0.78)" strokeWidth="0.65" />
        </svg>
      </div>

      {/* JOINT 2: Subtle machined swivel collar connecting seamlessly into the card's metal ring */}
      <div
        ref={wireGroupRef}
        style={{
          transform: `translate3d(0px, ${bailLen}px, 0)`,
          transformOrigin: '50% 4px',
        }}
        className="absolute -top-[5px] left-1/2 -ml-[10px] w-[20px] z-40 pointer-events-none will-change-transform"
      >
        <svg width="20" height="14" viewBox="0 0 20 14" className="overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="swivelCollarChrome" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5C5C59" />
              <stop offset="30%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#AEAEAA" />
              <stop offset="100%" stopColor="#52524F" />
            </linearGradient>
          </defs>
          <rect
            x="6.2"
            y="1.5"
            width="7.6"
            height="7.5"
            rx="2.6"
            fill="url(#swivelCollarChrome)"
            stroke="#52524F"
            strokeWidth="0.55"
          />
          <line x1="8.6" y1="2.4" x2="8.6" y2="8.2" stroke="rgba(255,255,255,0.88)" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
}
