import React from 'react';

export default function BadgeStraps({
  leftStrapRef,
  rightStrapRef,
  leftWeaveRef,
  rightWeaveRef,
  leftStitchRef,
  rightStitchRef,
  leftShadow1Ref,
  rightShadow1Ref,
  leftShadow2Ref,
  rightShadow2Ref,
}) {
  return (
    <svg
      width="400"
      height="120"
      viewBox="0 0 400 120"
      className="pointer-events-none overflow-visible absolute top-0 left-1/2 -translate-x-1/2 z-10"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="wovenBlackFabric"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="6" height="6" fill="#1D1D1F" />
          <path d="M 0 1.5 L 6 1.5" stroke="rgba(255,255,255,0.085)" strokeWidth="1" />
          <path d="M 0 4.5 L 6 4.5" stroke="rgba(0,0,0,0.42)" strokeWidth="1.1" />
          <path d="M 3 0 L 3 6" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
        </pattern>

        <linearGradient id="fabricShadeLeft" gradientUnits="userSpaceOnUse" x1="60" y1="-280" x2="210" y2="20">
          <stop offset="0%" stopColor="#141416" />
          <stop offset="50%" stopColor="#262629" />
          <stop offset="100%" stopColor="#161618" />
        </linearGradient>
        <linearGradient id="fabricShadeRight" gradientUnits="userSpaceOnUse" x1="340" y1="-280" x2="190" y2="20">
          <stop offset="0%" stopColor="#19191B" />
          <stop offset="50%" stopColor="#2B2B2E" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
      </defs>

      <path
        ref={leftShadow1Ref}
        d="M 112 -225 C 140 -145, 178 -44, 197 10"
        fill="none"
        stroke="rgba(8,8,8,0.032)"
        strokeWidth="28"
        transform="translate(13, 12)"
      />
      <path
        ref={rightShadow1Ref}
        d="M 288 -225 C 260 -145, 222 -44, 203 10"
        fill="none"
        stroke="rgba(8,8,8,0.032)"
        strokeWidth="28"
        transform="translate(13, 12)"
      />
      <path
        ref={leftShadow2Ref}
        d="M 112 -225 C 140 -145, 178 -44, 197 10"
        fill="none"
        stroke="rgba(8,8,8,0.052)"
        strokeWidth="19"
        transform="translate(11, 10)"
      />
      <path
        ref={rightShadow2Ref}
        d="M 288 -225 C 260 -145, 222 -44, 203 10"
        fill="none"
        stroke="rgba(8,8,8,0.052)"
        strokeWidth="19"
        transform="translate(11, 10)"
      />

      <path
        ref={leftStrapRef}
        d="M 112 -225 C 140 -145, 178 -44, 197 10"
        fill="none"
        stroke="url(#fabricShadeLeft)"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      <path
        ref={leftWeaveRef}
        d="M 112 -225 C 140 -145, 178 -44, 197 10"
        fill="none"
        stroke="url(#wovenBlackFabric)"
        strokeWidth="15.5"
        strokeLinecap="butt"
        opacity="0.92"
      />
      <path
        ref={leftStitchRef}
        d="M 112 -225 C 140 -145, 178 -44, 197 10"
        fill="none"
        stroke="rgba(255,255,255,0.11)"
        strokeWidth="0.9"
        strokeDasharray="1.8 2.6"
      />

      <path
        ref={rightStrapRef}
        d="M 288 -225 C 260 -145, 222 -44, 203 10"
        fill="none"
        stroke="url(#fabricShadeRight)"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      <path
        ref={rightWeaveRef}
        d="M 288 -225 C 260 -145, 222 -44, 203 10"
        fill="none"
        stroke="url(#wovenBlackFabric)"
        strokeWidth="15.5"
        strokeLinecap="butt"
        opacity="0.95"
      />
      <path
        ref={rightStitchRef}
        d="M 288 -225 C 260 -145, 222 -44, 203 10"
        fill="none"
        stroke="rgba(255,255,255,0.13)"
        strokeWidth="0.9"
        strokeDasharray="1.8 2.6"
      />
    </svg>
  );
}
