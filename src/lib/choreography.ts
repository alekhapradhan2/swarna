import { clamp, lerp } from "@/lib/utils";

export interface CardPose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  opacity: number;
  softness: number;
  glow: number;
}

export interface CameraPose {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  roll: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerpPose(a: CardPose, b: CardPose, t: number): CardPose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    rx: lerp(a.rx, b.rx, t),
    ry: lerp(a.ry, b.ry, t),
    rz: lerp(a.rz, b.rz, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
    softness: lerp(a.softness, b.softness, t),
    glow: lerp(a.glow, b.glow, t),
  };
}

function lerpCamera(a: CameraPose, b: CameraPose, t: number): CameraPose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    lookX: lerp(a.lookX, b.lookX, t),
    lookY: lerp(a.lookY, b.lookY, t),
    lookZ: lerp(a.lookZ, b.lookZ, t),
    roll: lerp(a.roll, b.roll, t),
  };
}

/**
 * Chapter 0: Cover & Awakening Ring of Today's Diary
 */
function getCoverBurstPose(
  idx: number,
  total: number,
  explosion: number,
  time: number,
  isMobile: boolean
): CardPose {
  if (idx === 0) {
    const arrive = clamp(explosion * 1.4, 0, 1);
    const settle = smoothstep(0.35, 1.0, explosion);
    return {
      x: 0,
      y: lerp(0, isMobile ? 0.55 : 0.35, settle) + Math.sin(time * 0.7) * 0.07,
      z: lerp(0.5, -0.4, settle),
      rx: Math.sin(time * 0.45) * 0.03,
      ry: lerp(0.06, 0.08, arrive) + Math.cos(time * 0.4) * 0.04,
      rz: 0,
      scale: lerp(isMobile ? 1.15 : 1.35, isMobile ? 0.85 : 1.05, settle),
      opacity: 1,
      softness: 0,
      glow: 0.78,
    };
  }

  const angle = (idx / Math.max(1, total - 1)) * Math.PI * 2 + time * 0.06;
  const radius = (2.6 + (idx % 3) * 1.45) * (isMobile ? 0.66 : 1.02);
  const targetX = Math.cos(angle) * radius;
  const targetY =
    Math.sin(angle) * radius * (isMobile ? 0.9 : 0.65) +
    (isMobile ? 0.45 : 0.25);
  const targetZ = -1.6 - (idx % 3) * 1.3;

  const burst = smoothstep(0.04, 0.95, explosion);
  return {
    x: lerp(0, targetX, burst),
    y: lerp(0, targetY, burst),
    z: lerp(-1.8, targetZ, burst),
    rx: lerp(0, Math.sin(angle) * 0.08, burst),
    ry: lerp(0, -Math.cos(angle) * 0.16, burst),
    rz: 0,
    scale: lerp(0.18, (0.64 - (idx % 3) * 0.08) * (isMobile ? 0.78 : 0.95), burst),
    opacity: smoothstep(0.02, 0.35, explosion) * 0.95,
    softness: lerp(0.8, 0.05, burst),
    glow: 0.42,
  };
}

/**
 * Chapter 1: About Her Eyes — 3D Iris Ring + Upper/Lower Eyelid Arcs
 */
function getHerEyesPose(
  idx: number,
  total: number,
  localP: number,
  time: number,
  isMobile: boolean
): CardPose {
  const isIris = idx < 8;
  if (isIris) {
    const a = (idx / 8) * Math.PI * 2 + time * 0.12 + localP * 0.6;
    const r = isMobile ? 1.65 : 2.35;
    return {
      x: Math.cos(a) * r,
      y: Math.sin(a) * r + (isMobile ? 0.65 : 0.45),
      z: Math.sin(a * 2) * 0.5 - 0.6,
      rx: Math.sin(a) * 0.06,
      ry: -Math.cos(a) * 0.14,
      rz: 0,
      scale: isMobile ? 0.58 : 0.72,
      opacity: 0.98,
      softness: 0,
      glow: 0.65,
    };
  }

  // Outer 16 photos form upper and lower curved almond eyelid arcs
  const arcIdx = idx - 8;
  const arcTotal = Math.max(1, total - 8);
  const isUpper = arcIdx % 2 === 0;
  const slot = Math.floor(arcIdx / 2) / Math.max(1, Math.ceil(arcTotal / 2) - 1);
  const u = slot * 2 - 1; // -1 .. +1 left to right
  const widthSpan = isMobile ? 3.8 : 6.4;
  const archHeight = isMobile ? 2.15 : 2.85;

  const x = u * widthSpan;
  const arch = (1 - u * u) * archHeight;
  const y =
    (isUpper ? arch + 0.55 : -arch + 0.55) +
    (isMobile ? 0.55 : 0.35) +
    Math.sin(time * 0.5 + idx) * 0.08;
  const z = -1.6 - Math.abs(u) * 1.4;

  return {
    x,
    y,
    z,
    rx: isUpper ? 0.1 : -0.1,
    ry: -u * 0.22,
    rz: isUpper ? -u * 0.08 : u * 0.08,
    scale: (0.62 - Math.abs(u) * 0.12) * (isMobile ? 0.76 : 0.92),
    opacity: 0.94,
    softness: Math.abs(u) * 0.1,
    glow: 0.42,
  };
}

/**
 * Chapter 2: My Lakshmi — Blooming 3D Sacred Lotus Mandala
 */
function getLotusMandalaPose(
  idx: number,
  total: number,
  localP: number,
  time: number,
  isMobile: boolean
): CardPose {
  const innerCount = 8;
  const isInner = idx < innerCount;
  if (isInner) {
    const a = (idx / innerCount) * Math.PI * 2 + time * 0.09 + localP * 0.5;
    const rx = isMobile ? 2.45 : 3.55;
    const ry = isMobile ? 1.85 : 2.45;
    return {
      x: Math.cos(a) * rx,
      y: Math.sin(a) * ry + (isMobile ? 0.7 : 0.45),
      z: Math.sin(a * 4) * 0.45 - 1.2,
      rx: Math.sin(a) * 0.08,
      ry: -Math.cos(a) * 0.15,
      rz: 0,
      scale: isMobile ? 0.54 : 0.68,
      opacity: 0.96,
      softness: 0.02,
      glow: 0.68,
    };
  }

  const outerIdx = idx - innerCount;
  const outerTotal = Math.max(1, total - innerCount);
  const a = (outerIdx / outerTotal) * Math.PI * 2 - time * 0.065 + localP * 0.4;
  const rx = isMobile ? 3.85 : 6.1;
  const ry = isMobile ? 2.95 : 3.95;
  const petalWave = Math.sin(a * 8) * (isMobile ? 0.35 : 0.48);

  return {
    x: Math.cos(a) * rx,
    y: Math.sin(a) * ry + petalWave + (isMobile ? 0.65 : 0.4),
    z: -2.5 + Math.cos(a * 4) * 0.65,
    rx: Math.sin(a) * 0.06,
    ry: -Math.cos(a) * 0.18,
    rz: Math.cos(a) * 0.06,
    scale: isMobile ? 0.46 : 0.6,
    opacity: 0.9,
    softness: 0.08,
    glow: 0.52,
  };
}

/**
 * Chapter 3: Deep Romantic Compliments — Flowing 3D Diary Ribbon Wave
 */
function getDiaryRibbonPose(
  idx: number,
  total: number,
  localP: number,
  time: number,
  isMobile: boolean
): CardPose {
  // Smooth S-curve ribbon scrolling gently across the camera
  const spacing = isMobile ? 1.65 : 2.15;
  const centerOffset = localP * (total - 6) * spacing * 0.55;
  const x = (idx - 3) * spacing - centerOffset;
  const y =
    Math.sin(idx * 0.65 + time * 0.35) * (isMobile ? 1.15 : 1.45) +
    (isMobile ? 0.65 : 0.45);
  const z = Math.cos(idx * 0.65 + time * 0.25) * 1.8 - 1.2;

  const distFade = clamp(1 - Math.abs(x) / (isMobile ? 8.5 : 12.5), 0.12, 1);

  return {
    x,
    y,
    z,
    rx: Math.sin(idx * 0.5) * 0.06,
    ry: -clamp(x * 0.06, -0.35, 0.35),
    rz: Math.cos(idx * 0.4) * 0.05,
    scale: (0.68 + distFade * 0.28) * (isMobile ? 0.8 : 0.98),
    opacity: distFade,
    softness: (1 - distFade) * 0.45,
    glow: 0.25 + distFade * 0.45,
  };
}

/**
 * Chapter 4: Poetry Written In Stars — 3-Arm Tilted Milky Way Spiral Galaxy
 */
function getSpiralGalaxyPose(
  idx: number,
  total: number,
  localP: number,
  time: number,
  isMobile: boolean
): CardPose {
  if (idx === 0) {
    return {
      x: 0,
      y: (isMobile ? 0.65 : 0.45) + Math.sin(time * 0.6) * 0.06,
      z: -0.5,
      rx: Math.sin(time * 0.4) * 0.03,
      ry: Math.cos(time * 0.35) * 0.05,
      rz: 0,
      scale: isMobile ? 0.9 : 1.1,
      opacity: 1,
      softness: 0,
      glow: 0.9,
    };
  }

  const arm = (idx - 1) % 3;
  const armIdx = Math.floor((idx - 1) / 3);
  const perArm = Math.max(1, Math.ceil((total - 1) / 3));
  const u = armIdx / perArm;

  const angle =
    arm * ((Math.PI * 2) / 3) +
    u * Math.PI * 2.35 +
    localP * 1.1 +
    time * 0.065;
  const radius = (1.65 + u * 6.4) * (isMobile ? 0.62 : 1.02);

  const flatX = Math.cos(angle) * radius;
  const flatZ = Math.sin(angle) * radius;

  return {
    x: flatX,
    y: flatZ * (isMobile ? 0.58 : 0.48) + flatX * 0.12 + (isMobile ? 0.55 : 0.35),
    z: -2.2 + flatZ * 0.78 - u * 1.2,
    rx: -0.18 + Math.sin(angle) * 0.06,
    ry: -Math.cos(angle) * 0.15,
    rz: 0.06,
    scale: (0.64 - u * 0.16) * (isMobile ? 0.78 : 0.94),
    opacity: 0.96 - u * 0.12,
    softness: u * 0.12,
    glow: 0.4 + (1 - u) * 0.35,
  };
}

/**
 * Chapter 5: Finale — 3D Glowing Heart-Shaped Constellation
 */
function getHeartFinalePose(
  idx: number,
  total: number,
  time: number,
  isMobile: boolean
): CardPose {
  const t = (idx / total) * Math.PI * 2;
  const hx = 16 * Math.pow(Math.sin(t), 3);
  const hy =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  const pulse = 1 + Math.sin(time * 1.35) * 0.025;
  const heartScale = (isMobile ? 0.19 : 0.29) * pulse;

  return {
    x: hx * heartScale,
    y: hy * heartScale + (isMobile ? 1.55 : 1.35),
    z: Math.sin(t * 3 + time * 0.4) * 0.75 - 0.8,
    rx: Math.sin(time * 0.5 + idx) * 0.05,
    ry: Math.cos(time * 0.45 + idx) * 0.08,
    rz: 0,
    scale: (isMobile ? 0.4 : 0.52) * (0.9 + (idx % 3) * 0.06),
    opacity: 0.96,
    softness: 0.04,
    glow: 0.55 + Math.sin(time * 1.6 + idx * 0.4) * 0.18,
  };
}

export function computeCardPose(
  idx: number,
  total: number,
  filmProgress: number, // 0..5 across 6 diary chapters
  introArrive: number, // 0..1
  explosionBurst: number, // 0..1
  _spotlightIdx: number,
  time: number,
  isMobile: boolean
): CardPose {
  if (filmProgress <= 0.001 && explosionBurst < 0.999) {
    if (idx === 0) {
      const emerge = smoothstep(0, 1, introArrive);
      const leadPose: CardPose = {
        x: 0,
        y: (isMobile ? 0.55 : 0.35) + Math.sin(time * 0.65) * 0.06,
        z: lerp(-12, 0.5, emerge),
        rx: Math.sin(time * 0.4) * 0.04,
        ry: lerp(-0.55, 0.06, emerge) + Math.cos(time * 0.35) * 0.05,
        rz: 0,
        scale: lerp(0.55, isMobile ? 1.15 : 1.35, emerge),
        opacity: smoothstep(0.05, 0.55, introArrive),
        softness: lerp(0.95, 0.02, emerge),
        glow: lerp(0.2, 0.78, emerge),
      };
      if (explosionBurst <= 0.001) return leadPose;
      return lerpPose(
        leadPose,
        getCoverBurstPose(idx, total, explosionBurst, time, isMobile),
        explosionBurst
      );
    }
    return getCoverBurstPose(idx, total, explosionBurst, time, isMobile);
  }

  const p = clamp(filmProgress, 0, 5);
  const seg = Math.min(Math.floor(p), 4);
  const localT = smoothstep(0, 1, p - seg);

  const poseForChapter = (c: number): CardPose => {
    switch (c) {
      case 0:
        return getCoverBurstPose(
          idx,
          total,
          Math.max(explosionBurst, 0.4),
          time,
          isMobile
        );
      case 1:
        return getHerEyesPose(idx, total, clamp(p - 0.5, 0, 1), time, isMobile);
      case 2:
        return getLotusMandalaPose(idx, total, clamp(p - 1.5, 0, 1), time, isMobile);
      case 3:
        return getDiaryRibbonPose(idx, total, clamp(p - 2.5, 0, 1.3), time, isMobile);
      case 4:
        return getSpiralGalaxyPose(idx, total, clamp(p - 3.5, 0, 1), time, isMobile);
      case 5:
      default:
        return getHeartFinalePose(idx, total, time, isMobile);
    }
  };

  return lerpPose(poseForChapter(seg), poseForChapter(seg + 1), localT);
}

export function computeCameraPose(
  filmProgress: number,
  introArrive: number,
  explosionBurst: number,
  time: number,
  isMobile: boolean
): CameraPose {
  if (filmProgress <= 0.001 && explosionBurst < 0.999) {
    const arrive = smoothstep(0, 1, introArrive);
    return {
      x: Math.sin(time * 0.25) * 0.15,
      y: Math.cos(time * 0.22) * 0.1,
      z: lerp(10.5, isMobile ? 7.6 : 5.8, arrive) + explosionBurst * 1.4,
      lookX: 0,
      lookY: isMobile ? 0.2 : 0.1,
      lookZ: 0,
      roll: 0,
    };
  }

  const p = clamp(filmProgress, 0, 5);
  const seg = Math.min(Math.floor(p), 4);
  const localT = smoothstep(0, 1, p - seg);

  const camForChapter = (c: number): CameraPose => {
    switch (c) {
      case 0:
        return {
          x: Math.sin(time * 0.2) * 0.25,
          y: 0.15,
          z: isMobile ? 10.6 : 8.2,
          lookX: 0,
          lookY: isMobile ? 0.3 : 0.2,
          lookZ: -1.4,
          roll: 0,
        };
      case 1:
        return {
          x: Math.sin(time * 0.25) * 0.45,
          y: isMobile ? 0.55 : 0.35,
          z: isMobile ? 11.4 : 8.8,
          lookX: 0,
          lookY: isMobile ? 0.5 : 0.35,
          lookZ: -1.0,
          roll: Math.sin(time * 0.2) * 0.02,
        };
      case 2:
        return {
          x: Math.sin(time * 0.22) * 0.4,
          y: isMobile ? 0.55 : 0.35,
          z: isMobile ? 13.4 : 10.4,
          lookX: 0,
          lookY: isMobile ? 0.55 : 0.35,
          lookZ: -1.6,
          roll: 0,
        };
      case 3:
        return {
          x: Math.sin(time * 0.28) * 0.5,
          y: isMobile ? 0.55 : 0.35,
          z: isMobile ? 10.6 : 8.2,
          lookX: 0,
          lookY: isMobile ? 0.5 : 0.35,
          lookZ: -1.2,
          roll: Math.sin(time * 0.22) * 0.025,
        };
      case 4:
        return {
          x: Math.sin(time * 0.22) * 0.65,
          y: (isMobile ? 0.65 : 0.45) + Math.cos(time * 0.18) * 0.2,
          z: isMobile ? 12.6 : 9.8,
          lookX: 0,
          lookY: isMobile ? 0.45 : 0.3,
          lookZ: -1.8,
          roll: 0.03,
        };
      case 5:
      default:
        return {
          x: Math.sin(time * 0.18) * 0.4,
          y: isMobile ? 0.1 : 0.0,
          z: isMobile ? 17.2 : 13.8,
          lookX: 0,
          lookY: isMobile ? 0.2 : 0.1,
          lookZ: -0.8,
          roll: 0,
        };
    }
  };

  return lerpCamera(camForChapter(seg), camForChapter(seg + 1), localT);
}
