import React from 'react';

export default function BadgeCard({
  cardGroupRef,
  sleeveRef,
  isRtl,
  isDraggingUI,
  initialY,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}) {
  const cardSrc = isRtl ? '/badge/card-ar.png' : '/badge/card-en.png';

  return (
    <div
      ref={cardGroupRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      style={{
        transform: `translate3d(0px, ${initialY}px, 0)`,
        transformOrigin: '50% 6px',
      }}
      className={`absolute -top-[6px] left-1/2 -translate-x-1/2 z-20 w-[clamp(224px,56vw,268px)] sm:w-[clamp(256px,33.8vh,332px)] pointer-events-auto touch-none will-change-transform select-none ${
        isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      role="region"
      aria-label={
        isRtl
          ? 'بطاقة تعريف عبدالله المحيا التفاعلية'
          : 'Interactive ID badge for Abdullah Almuhaya'
      }
    >
      <div
        ref={sleeveRef}
        style={{
          filter: 'drop-shadow(10px 18px 22px rgba(8,8,8,0.14))',
        }}
        className="relative w-full"
      >
        <img
          src={cardSrc}
          alt={isRtl ? 'بطاقة عبدالله المحيا' : 'Abdullah Almuhaya ID Badge'}
          draggable={false}
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>
    </div>
  );
}
