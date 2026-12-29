export const BAIL_LEN = 52;
export const CONN_LEN = 4;

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function stepBadgePhysics(p, dt, reduced) {
  const endOff = p.isCompact ? 2.6 : 3.0;

  const swivelX = p.cx - Math.sin(p.bailAngle) * BAIL_LEN;
  const swivelY = p.cy + Math.cos(p.bailAngle) * BAIL_LEN;
  const slotX = swivelX - Math.sin(p.connAngle) * CONN_LEN;
  const slotY = swivelY + Math.cos(p.connAngle) * CONN_LEN;

  const relRopeX = p.cx;
  const relRopeY = p.cy + p.lStrap;
  const ropeDist = Math.hypot(relRopeX, relRopeY) || 1;
  const naturalArcY =
    Math.abs(p.cx) < p.lStrap * 0.85
      ? -(p.lStrap - Math.sqrt(Math.max(400, p.lStrap * p.lStrap - p.cx * p.cx)))
      : -p.lStrap * 0.45;

  const kClaspX = reduced
    ? 120
    : p.dragging
      ? 2.2
      : p.hoverActive
        ? 24
        : p.returningFromDrag
          ? 28
          : 24;
  const cClaspX = reduced
    ? 24
    : p.dragging
      ? 7.2
      : p.hoverActive
        ? 7.8
        : p.returningFromDrag
          ? 1.85
          : 5.4;

  const kClaspY = reduced ? 220 : p.dragging ? 4.5 : 155;
  const cClaspY = reduced ? 30 : p.dragging ? 8.2 : 19;

  let fClaspX = -kClaspX * p.cx - cClaspX * p.cvx;
  let fClaspY = -kClaspY * (p.cy - (p.dragging ? 0 : naturalArcY)) - cClaspY * p.cvy;

  if (!p.dragging && ropeDist > p.lStrap) {
    const stretch = ropeDist - p.lStrap;
    fClaspX -= (relRopeX / ropeDist) * stretch * 48;
    fClaspY -= (relRopeY / ropeDist) * stretch * 48;
  }

  const gCard = reduced ? 95 : p.hoverActive ? 26 : 26;
  const dampCard = reduced
    ? 22
    : p.dragging
      ? 5.8
      : p.hoverActive
        ? 6.2
        : p.returningFromDrag
          ? 1.38
          : 4.4;
  let cardTorque = -gCard * Math.sin(p.cardAngle) - dampCard * p.cardVel;

  if (p.dragging) {
    const cosA = Math.cos(p.cardAngle);
    const sinA = Math.sin(p.cardAngle);
    const grabWorldX = slotX + p.grabLocalX * cosA - p.grabLocalY * sinA;
    const grabWorldY = slotY + p.grabLocalX * sinA + p.grabLocalY * cosA;

    const errX = p.targetPtrX - grabWorldX;
    const errY = p.targetPtrY - grabWorldY;

    const pullStrength = reduced ? 46 : 86;
    const pullFx = errX * pullStrength;
    const pullFy = errY * pullStrength;

    fClaspX += pullFx * 0.92;
    fClaspY += pullFy * 0.88;

    const rx = grabWorldX - slotX;
    const ry = grabWorldY - slotY;
    cardTorque += (rx * pullFy - ry * pullFx) / 19500;
  } else if (p.hoverActive && !reduced) {
    const prox = p.hoverProximity;
    const nx = clamp(p.hoverRelX / 260, -1, 1);
    const ny = clamp(p.hoverRelY / 260, -1, 1);

    const maxHoverTravel = p.isCompact ? 9 : 16;
    const desiredCx = nx * maxHoverTravel * prox;
    const desiredCy = ny * 4.5 * prox;

    fClaspX += (desiredCx - p.cx) * 20;
    fClaspY += (desiredCy - p.cy) * 18;

    const desiredCardAngle = clamp(
      (-nx * 0.072 + clamp(-p.hoverVx * 0.000045, -0.035, 0.035)) * prox,
      -0.095,
      0.095
    );
    cardTorque += (desiredCardAngle - p.cardAngle) * 18;

    p.hoverVx *= Math.max(0, 1 - 12 * dt);
  }

  const claspAccelX = fClaspX;
  p.cvx += claspAccelX * dt;
  p.cvy += fClaspY * dt;
  p.cx += p.cvx * dt;
  p.cy += p.cvy * dt;

  const coupleFactor = reduced ? 0 : p.returningFromDrag || p.dragging ? 0.0046 : 0.0022;
  cardTorque += claspAccelX * coupleFactor * Math.cos(p.cardAngle);

  p.cardVel += cardTorque * dt;
  p.cardAngle += p.cardVel * dt;

  const maxCardAngle = reduced ? 0.14 : 0.88;
  if (p.cardAngle > maxCardAngle) {
    p.cardAngle = maxCardAngle;
    if (p.cardVel > 0) p.cardVel *= -0.2;
  } else if (p.cardAngle < -maxCardAngle) {
    p.cardAngle = -maxCardAngle;
    if (p.cardVel < 0) p.cardVel *= -0.2;
  }

  const strapLineAngle = Math.atan2(-p.cx, Math.max(80, p.lStrap + p.cy));
  const targetBailAngle = strapLineAngle * 0.82 + p.cardAngle * 0.18;
  const bailAccel = (targetBailAngle - p.bailAngle) * 155 - p.bailVel * 14.5;
  p.bailVel += bailAccel * dt;
  p.bailAngle += p.bailVel * dt;

  const targetConnAngle = p.bailAngle * 0.26 + p.cardAngle * 0.74;
  const connAccel = (targetConnAngle - p.connAngle) * 190 - p.connVel * 15.5;
  p.connVel += connAccel * dt;
  p.connAngle += p.connVel * dt;

  const anchorLx = -p.anchorSpread;
  const anchorRx = p.anchorSpread;
  const endLx = p.cx - endOff;
  const endRx = p.cx + endOff;
  const endY = 10 + p.cy;

  const tangentLen = p.isCompact ? 34 : 52;
  const tangentDx = Math.sin(p.bailAngle) * tangentLen;
  const tangentDy = -Math.cos(p.bailAngle) * tangentLen;
  const slackBow = Math.max(0, -p.cy * 0.42) + Math.abs(p.cx) * 0.05;
  const velLag = reduced ? 0 : clamp(-p.cvx * 0.048, -42, 42);

  const targetLCp1x = anchorLx * 0.65 + endLx * 0.35 + velLag;
  const targetLCp1y = p.anchorY * 0.65 + endY * 0.35 + slackBow * 0.65;
  const targetLCp2x = endLx + tangentDx - endOff * 1.5 + velLag * 0.55;
  const targetLCp2y = endY + tangentDy + slackBow * 0.35;

  const targetRCp1x = anchorRx * 0.65 + endRx * 0.35 + velLag;
  const targetRCp1y = p.anchorY * 0.65 + endY * 0.35 + slackBow * 0.65;
  const targetRCp2x = endRx + tangentDx + endOff * 1.5 + velLag * 0.55;
  const targetRCp2y = endY + tangentDy + slackBow * 0.35;

  const kCp1 = reduced ? 240 : 66;
  const cCp1 = reduced ? 30 : 8.2;
  const kCp2 = reduced ? 260 : 94;
  const cCp2 = reduced ? 32 : 10.5;

  p.lCp1vx += ((targetLCp1x - p.lCp1x) * kCp1 - p.lCp1vx * cCp1) * dt;
  p.lCp1vy += ((targetLCp1y - p.lCp1y) * kCp1 - p.lCp1vy * cCp1) * dt;
  p.lCp1x += p.lCp1vx * dt;
  p.lCp1y += p.lCp1vy * dt;

  p.lCp2vx += ((targetLCp2x - p.lCp2x) * kCp2 - p.lCp2vx * cCp2) * dt;
  p.lCp2vy += ((targetLCp2y - p.lCp2y) * kCp2 - p.lCp2vy * cCp2) * dt;
  p.lCp2x += p.lCp2vx * dt;
  p.lCp2y += p.lCp2vy * dt;

  p.rCp1vx += ((targetRCp1x - p.rCp1x) * kCp1 - p.rCp1vx * cCp1) * dt;
  p.rCp1vy += ((targetRCp1y - p.rCp1y) * kCp1 - p.rCp1vy * cCp1) * dt;
  p.rCp1x += p.rCp1vx * dt;
  p.rCp1y += p.rCp1vy * dt;

  p.rCp2vx += ((targetRCp2x - p.rCp2x) * kCp2 - p.rCp2vx * cCp2) * dt;
  p.rCp2vy += ((targetRCp2y - p.rCp2y) * kCp2 - p.rCp2vy * cCp2) * dt;
  p.rCp2x += p.rCp2vx * dt;
  p.rCp2y += p.rCp2vy * dt;
}
