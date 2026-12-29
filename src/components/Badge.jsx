import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import BadgeStraps from './BadgeStraps.jsx';
import BadgeClasp from './BadgeClasp.jsx';
import BadgeCard from './BadgeCard.jsx';
import { BAIL_LEN, CONN_LEN, clamp, stepBadgePhysics } from './badgePhysics.js';

export default function Badge({ isRtl, heroRef }) {
  const prefersReducedMotion = useReducedMotion();
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  // Direct DOM/SVG refs for smooth 60–120fps physics with zero React re-renders per frame
  const stageRef = useRef(null);
  const bailGroupRef = useRef(null);
  const wireGroupRef = useRef(null);
  const cardGroupRef = useRef(null);
  const sleeveRef = useRef(null);

  // Unified SVG strap refs (woven base + textile weave overlay + soft diffused shadows)
  const leftStrapRef = useRef(null);
  const rightStrapRef = useRef(null);
  const leftWeaveRef = useRef(null);
  const rightWeaveRef = useRef(null);
  const leftStitchRef = useRef(null);
  const rightStitchRef = useRef(null);
  const leftShadow1Ref = useRef(null);
  const rightShadow1Ref = useRef(null);
  const leftShadow2Ref = useRef(null);
  const rightShadow2Ref = useRef(null);

  // Mutable multi-joint physics state
  const physRef = useRef({
    // Joint 1: flexible V-convergence knot (0,0 = natural resting hang)
    cx: 0,
    cy: 0,
    cvx: 0,
    cvy: 0,

    // Upper & lower flexible Cubic-Bezier curve control nodes for both woven straps
    lCp1x: -66,
    lCp1y: -150,
    lCp1vx: 0,
    lCp1vy: 0,
    lCp2x: -16,
    lCp2y: -44,
    lCp2vx: 0,
    lCp2vy: 0,

    rCp1x: 66,
    rCp1y: -150,
    rCp1vx: 0,
    rCp1vy: 0,
    rCp2x: 16,
    rCp2y: -44,
    rCp2vx: 0,
    rCp2vy: 0,

    // Articulated joint angles (radians; positive = clockwise in CSS screen space)
    bailAngle: 0,
    bailVel: 0,
    connAngle: 0,
    connVel: 0,
    cardAngle: 0,
    cardVel: 0,

    // Mode 1: Whisper-light hover follow (mouse/pen without clicking)
    hoverActive: false,
    hoverRelX: 0,
    hoverRelY: 0,
    hoverVx: 0,
    hoverProximity: 0,
    lastHoverX: 0,
    lastHoverTime: 0,
    suppressHoverUntil: 0,
    returningFromDrag: false,

    // Mode 2: Unrestricted active drag (click-drag or touch drag — NO artificial box barrier!)
    dragging: false,
    pointerId: null,
    originScreenX: 0,
    originScreenY: 0,
    targetPtrX: 0,
    targetPtrY: 0,
    grabLocalX: 0,
    grabLocalY: 145,

    // Measured top-edge lanyard geometry
    isCompact: false,
    anchorY: -225,
    anchorSpread: 88,
    lStrap: 215,

    // Loop bookkeeping
    rafId: null,
    lastTime: 0,
    awake: false,
  });

  useEffect(() => {
    const p = physRef.current;

    const syncGeometry = () => {
      const w = window.innerWidth;
      p.isCompact = w < 640;

      let topDist = p.isCompact ? 165 : 195;
      if (stageRef.current && heroRef?.current) {
        const sRect = stageRef.current.getBoundingClientRect();
        const hRect = heroRef.current.getBoundingClientRect();
        topDist = Math.max(120, Math.round(sRect.top - hRect.top));
      }

      // Straps always enter continuously from above the exact top edge of <header>
      p.anchorY = -(topDist + 48);
      const angleRatio = p.isCompact ? 0.21 : w < 960 ? 0.34 : 0.38;
      p.anchorSpread = Math.round(Math.abs(p.anchorY) * angleRatio);
      p.lStrap = Math.max(165, topDist + 24);

      if (!p.awake && !p.dragging && !p.hoverActive) {
        const endOff = p.isCompact ? 2.6 : 3.0;
        p.lCp1x = -p.anchorSpread * 0.66 - endOff * 0.34;
        p.lCp1y = p.anchorY * 0.66 + 10 * 0.34;
        p.lCp2x = -p.anchorSpread * 0.22 - endOff * 0.78;
        p.lCp2y = p.anchorY * 0.22 + 10 * 0.78;

        p.rCp1x = p.anchorSpread * 0.66 + endOff * 0.34;
        p.rCp1y = p.anchorY * 0.66 + 10 * 0.34;
        p.rCp2x = p.anchorSpread * 0.22 + endOff * 0.78;
        p.rCp2y = p.anchorY * 0.22 + 10 * 0.78;
      }
    };

    // Forward kinematics: every part derives mathematically from its parent joint (zero gap ever)
    const renderFrame = () => {
      const endOff = p.isCompact ? 2.6 : 3.0;

      // Joint 2: exact machined swivel hub center at bottom of vertical fabric extension + chrome D-bail
      const swivelX = p.cx - Math.sin(p.bailAngle) * BAIL_LEN;
      const swivelY = p.cy + Math.cos(p.bailAngle) * BAIL_LEN;

      // Joint 3: exact top stadium slot center at bottom of detailed articulated clasp
      const slotX = swivelX - Math.sin(p.connAngle) * CONN_LEN;
      const slotY = swivelY + Math.cos(p.connAngle) * CONN_LEN;

      if (bailGroupRef.current) {
        bailGroupRef.current.style.transform = `translate3d(${p.cx.toFixed(2)}px, ${p.cy.toFixed(2)}px, 0) rotate(${((p.bailAngle * 180) / Math.PI).toFixed(3)}deg)`;
      }

      if (wireGroupRef.current) {
        wireGroupRef.current.style.transform = `translate3d(${swivelX.toFixed(2)}px, ${swivelY.toFixed(2)}px, 0) rotate(${((p.connAngle * 180) / Math.PI).toFixed(3)}deg)`;
      }

      if (cardGroupRef.current) {
        cardGroupRef.current.style.transform = `translate3d(${slotX.toFixed(2)}px, ${slotY.toFixed(2)}px, 0) rotate(${((p.cardAngle * 180) / Math.PI).toFixed(3)}deg)`;
      }

      // Soft organic drop-shadow hugging the transparent badge silhouette as it swings
      if (sleeveRef.current) {
        const shX = clamp(10 - slotX * 0.045, -18, 32);
        const shY = clamp(18 + Math.abs(slotX) * 0.025, 16, 30);
        sleeveRef.current.style.filter = `drop-shadow(${shX.toFixed(1)}px ${shY.toFixed(1)}px 22px rgba(8,8,8,0.14))`;
      }

      // Cubic-Bezier woven V-straps terminating cleanly into the top of the vertical fabric extension
      const endLx = 200 - endOff + p.cx;
      const endRx = 200 + endOff + p.cx;
      const endY = 10 + p.cy;

      const dLeft = `M ${(200 - p.anchorSpread).toFixed(1)} ${p.anchorY.toFixed(1)} C ${(200 + p.lCp1x).toFixed(2)} ${p.lCp1y.toFixed(2)}, ${(200 + p.lCp2x).toFixed(2)} ${p.lCp2y.toFixed(2)}, ${endLx.toFixed(2)} ${endY.toFixed(2)}`;
      const dRight = `M ${(200 + p.anchorSpread).toFixed(1)} ${p.anchorY.toFixed(1)} C ${(200 + p.rCp1x).toFixed(2)} ${p.rCp1y.toFixed(2)}, ${(200 + p.rCp2x).toFixed(2)} ${p.rCp2y.toFixed(2)}, ${endRx.toFixed(2)} ${endY.toFixed(2)}`;

      if (leftStrapRef.current) leftStrapRef.current.setAttribute('d', dLeft);
      if (rightStrapRef.current) rightStrapRef.current.setAttribute('d', dRight);
      if (leftWeaveRef.current) leftWeaveRef.current.setAttribute('d', dLeft);
      if (rightWeaveRef.current) rightWeaveRef.current.setAttribute('d', dRight);
      if (leftStitchRef.current) leftStitchRef.current.setAttribute('d', dLeft);
      if (rightStitchRef.current) rightStitchRef.current.setAttribute('d', dRight);
      if (leftShadow1Ref.current) leftShadow1Ref.current.setAttribute('d', dLeft);
      if (rightShadow1Ref.current) rightShadow1Ref.current.setAttribute('d', dRight);
      if (leftShadow2Ref.current) leftShadow2Ref.current.setAttribute('d', dLeft);
      if (rightShadow2Ref.current) rightShadow2Ref.current.setAttribute('d', dRight);
    };

    const stepPhysics = (dt) => stepBadgePhysics(p, dt, Boolean(prefersReducedMotion));

    const tick = (now) => {
      if (!p.lastTime) p.lastTime = now;
      const rawDt = Math.min(0.032, Math.max(0.001, (now - p.lastTime) / 1000));
      p.lastTime = now;

      const subDt = rawDt * 0.5;
      stepPhysics(subDt);
      stepPhysics(subDt);
      renderFrame();

      const energy =
        Math.abs(p.cx) +
        Math.abs(p.cy) +
        Math.abs(p.cvx) * 0.25 +
        Math.abs(p.cvy) * 0.25 +
        Math.abs(p.cardAngle) * 45 +
        Math.abs(p.cardVel) * 18 +
        Math.abs(p.bailAngle) * 30 +
        Math.abs(p.lCp1vx) * 0.08 +
        Math.abs(p.rCp1vx) * 0.08;

      if (!p.dragging && !p.hoverActive && energy < 0.04) {
        p.cx = 0;
        p.cy = 0;
        p.cvx = 0;
        p.cvy = 0;
        p.bailAngle = 0;
        p.bailVel = 0;
        p.connAngle = 0;
        p.connVel = 0;
        p.cardAngle = 0;
        p.cardVel = 0;
        p.returningFromDrag = false;
        const endOff = p.isCompact ? 2.6 : 3.0;
        p.lCp1x = -p.anchorSpread * 0.66 - endOff * 0.34;
        p.lCp1y = p.anchorY * 0.66 + 10 * 0.34;
        p.lCp2x = -p.anchorSpread * 0.22 - endOff * 0.78;
        p.lCp2y = p.anchorY * 0.22 + 10 * 0.78;
        p.rCp1x = p.anchorSpread * 0.66 + endOff * 0.34;
        p.rCp1y = p.anchorY * 0.66 + 10 * 0.34;
        p.rCp2x = p.anchorSpread * 0.22 + endOff * 0.78;
        p.rCp2y = p.anchorY * 0.22 + 10 * 0.78;
        p.lCp1vx = p.lCp1vy = p.lCp2vx = p.lCp2vy = 0;
        p.rCp1vx = p.rCp1vy = p.rCp2vx = p.rCp2vy = 0;
        renderFrame();
        p.awake = false;
        p.rafId = null;
        return;
      }

      p.rafId = window.requestAnimationFrame(tick);
    };

    const wakeLoop = () => {
      if (!p.awake) {
        p.awake = true;
        p.lastTime = 0;
        p.rafId = window.requestAnimationFrame(tick);
      }
    };

    p.wakeLoop = wakeLoop;

    syncGeometry();
    renderFrame();

    const layoutTimer = window.setTimeout(() => {
      syncGeometry();
      renderFrame();
    }, 80);

    // Mode 1: Whisper-light hover follow (mouse/pen only)
    const onGlobalPointerMove = (e) => {
      if (prefersReducedMotion) return;
      if (e.pointerType === 'touch') return;
      if (p.dragging) return;
      if (performance.now() < p.suppressHoverUntil) return;
      if (!stageRef.current) return;

      const sRect = stageRef.current.getBoundingClientRect();
      const hRect = heroRef?.current ? heroRef.current.getBoundingClientRect() : sRect;

      const insideHeroY = e.clientY >= hRect.top && e.clientY <= hRect.bottom;
      const stageCenterX = sRect.left + sRect.width / 2;
      const badgeCenterY = sRect.top + BAIL_LEN + CONN_LEN + 150;

      const relX = e.clientX - stageCenterX;
      const relY = e.clientY - badgeCenterY;
      const hoverRadiusX = Math.max(260, hRect.width * 0.36);
      const hoverRadiusY = Math.max(280, hRect.height * 0.48);

      if (insideHeroY && Math.abs(relX) <= hoverRadiusX && Math.abs(relY) <= hoverRadiusY) {
        const now = performance.now();
        if (p.hoverActive && p.lastHoverTime > 0) {
          const dtHover = Math.max(0.01, (now - p.lastHoverTime) / 1000);
          const instVx = (relX - p.lastHoverX) / dtHover;
          p.hoverVx = p.hoverVx * 0.72 + clamp(instVx, -1200, 1200) * 0.28;
        } else {
          p.hoverVx = 0;
        }

        const normDist = Math.hypot(relX / hoverRadiusX, relY / hoverRadiusY);
        p.hoverProximity = clamp(1.15 - normDist * 0.55, 0.2, 1);
        p.hoverRelX = relX;
        p.hoverRelY = relY;
        p.lastHoverX = relX;
        p.lastHoverTime = now;
        p.hoverActive = true;
        p.returningFromDrag = false;
        wakeLoop();
      } else if (p.hoverActive) {
        p.hoverActive = false;
        p.returningFromDrag = false;
        p.lastHoverTime = 0;
        wakeLoop();
      }
    };

    const onWindowPointerLeave = () => {
      if (p.hoverActive) {
        p.hoverActive = false;
        p.returningFromDrag = false;
        p.lastHoverTime = 0;
        wakeLoop();
      }
    };

    const onResize = () => {
      syncGeometry();
      renderFrame();
    };

    window.addEventListener('pointermove', onGlobalPointerMove, { passive: true });
    document.addEventListener('pointerleave', onWindowPointerLeave);
    window.addEventListener('blur', onWindowPointerLeave);
    window.addEventListener('resize', onResize);

    // Calm automatic opening pendulum sway on load that settles smoothly to rest
    let introTimer = null;
    if (!prefersReducedMotion) {
      introTimer = window.setTimeout(() => {
        if (p.dragging || p.hoverActive) return;
        p.returningFromDrag = true;
        p.cx = -13;
        p.cvx = 22;
        p.cardAngle = -0.088;
        p.cardVel = 0.20;
        p.bailAngle = 0.035;
        p.connAngle = -0.04;
        wakeLoop();
      }, 220);
    }

    return () => {
      window.clearTimeout(layoutTimer);
      if (introTimer) window.clearTimeout(introTimer);
      window.removeEventListener('pointermove', onGlobalPointerMove);
      document.removeEventListener('pointerleave', onWindowPointerLeave);
      window.removeEventListener('blur', onWindowPointerLeave);
      window.removeEventListener('resize', onResize);
      if (p.rafId) window.cancelAnimationFrame(p.rafId);
      p.awake = false;
      p.rafId = null;
    };
  }, [prefersReducedMotion, heroRef]);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!stageRef.current) return;

    const p = physRef.current;
    const rect = stageRef.current.getBoundingClientRect();
    p.originScreenX = rect.left + rect.width / 2;
    p.originScreenY = rect.top;

    const ptrX = e.clientX - p.originScreenX;
    const ptrY = e.clientY - p.originScreenY;

    const swivelX = p.cx - Math.sin(p.bailAngle) * BAIL_LEN;
    const swivelY = p.cy + Math.cos(p.bailAngle) * BAIL_LEN;
    const slotX = swivelX - Math.sin(p.connAngle) * CONN_LEN;
    const slotY = swivelY + Math.cos(p.connAngle) * CONN_LEN;

    const dx = ptrX - slotX;
    const dy = ptrY - slotY;
    const cosA = Math.cos(-p.cardAngle);
    const sinA = Math.sin(-p.cardAngle);

    p.grabLocalX = clamp(dx * cosA - dy * sinA, -120, 120);
    p.grabLocalY = clamp(dx * sinA + dy * cosA, 20, 345);

    p.targetPtrX = ptrX;
    p.targetPtrY = ptrY;
    p.hoverActive = false;
    p.returningFromDrag = true;
    p.dragging = true;
    p.pointerId = e.pointerId;

    setIsDraggingUI(true);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    if (p.wakeLoop) p.wakeLoop();
  };

  const handlePointerMove = (e) => {
    const p = physRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;
    p.targetPtrX = e.clientX - p.originScreenX;
    p.targetPtrY = e.clientY - p.originScreenY;
    if (p.wakeLoop) p.wakeLoop();
  };

  const endDrag = (e) => {
    const p = physRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;
    p.dragging = false;
    p.pointerId = null;
    p.returningFromDrag = true;
    p.suppressHoverUntil = performance.now() + 1400;
    p.hoverActive = false;
    setIsDraggingUI(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    if (p.wakeLoop) p.wakeLoop();
  };

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col items-center select-none pointer-events-none"
    >
      <BadgeStraps
        leftStrapRef={leftStrapRef}
        rightStrapRef={rightStrapRef}
        leftWeaveRef={leftWeaveRef}
        rightWeaveRef={rightWeaveRef}
        leftStitchRef={leftStitchRef}
        rightStitchRef={rightStitchRef}
        leftShadow1Ref={leftShadow1Ref}
        rightShadow1Ref={rightShadow1Ref}
        leftShadow2Ref={leftShadow2Ref}
        rightShadow2Ref={rightShadow2Ref}
      />

      <div className="relative w-[clamp(224px,56vw,268px)] sm:w-[clamp(256px,33.8vh,332px)] h-[520px] sm:h-[620px] pointer-events-none">
        <BadgeClasp bailGroupRef={bailGroupRef} wireGroupRef={wireGroupRef} bailLen={BAIL_LEN} />
        <BadgeCard
          cardGroupRef={cardGroupRef}
          sleeveRef={sleeveRef}
          isRtl={isRtl}
          isDraggingUI={isDraggingUI}
          initialY={BAIL_LEN + CONN_LEN}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
      </div>
    </div>
  );
}
