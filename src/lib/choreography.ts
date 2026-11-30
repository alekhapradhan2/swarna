import { clamp, lerp, seededRandom } from "@/lib/utils";

export interface CardPose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  opacity: number;
  softness: number; // 0 = sharp, 1 = dreamy soft focus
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
 * Scene 01 (Intro before Enter) & Scene 02 (Spiral Universe around "Your smile is my whole world to me")
 */
function getIntroExplosionPose(
  idx: number,
  total: number,
  explosion: number,
  time: number,
  isMobile: boolean
): CardPose {
  // Lead smiling photograph sits at the glowing galactic core
  if (idx === 0) {
    const arrive = clamp(explosion * 1.4, 0, 1);
    const settleCore = smoothstep(0.35, 1.0, explosion);
    return {
      x: 0,
      y: lerp(0, isMobile ? 0.55 : 0.3, settleCore) + Math.sin(time * 0.7) * 0.07,
      z: lerp(0.5, -0.35, settleCore),
      rx: Math.sin(time * 0.45) * 0.03,
      ry: lerp(0.06, 0.08, arrive) + Math.cos(time * 0.4) * 0.04,
      rz: 0,
      scale: lerp(isMobile ? 1.18 : 1.38, isMobile ? 0.88 : 1.08, settleCore),
      opacity: 1,
      softness: 0,
      glow: lerp(0.75, 0.82, settleCore),
    };
  }

  // Remaining photos burst outward into a 3-arm tilted 3D Spiral Galaxy Universe
  const arm = idx % 3;
  const armIndex = Math.floor((idx - 1) / 3);
  const perArm = Math.max(1, Math.ceil((total - 1) / 3));
  const u = armIndex / perArm; // 0 (inner core) -> 1 (outer spiral tip)

  const armBaseAngle = arm * ((Math.PI * 2) / 3);
  const spiralAngle =
    armBaseAngle + u * Math.PI * 2.2 + time * 0.085 + (seededRandom(idx + 31) - 0.5) * 0.22;
  const radius = (1.75 + u * 6.9) * (isMobile ? 0.64 : 1.04);

  const flatX = Math.cos(spiralAngle) * radius;
  const flatZ = Math.sin(spiralAngle) * radius;

  // Tilt the spiral galaxy disc toward the camera so all 3 spiral arms read clearly
  const targetX = flatX;
  const targetY =
    flatZ * (isMobile ? 0.62 : 0.52) +
    (isMobile ? 0.45 : 0.25) +
    (seededRandom(idx + 71) - 0.5) * 0.45;
  const targetZ = -1.9 + flatZ * 0.72 - u * 1.4;

  const burst = smoothstep(0.04, 0.95, explosion);
  return {
    x: lerp(0, targetX, burst) + Math.sin(time * 0.4 + idx) * 0.08 * burst,
    y: lerp(0, targetY, burst) + Math.cos(time * 0.35 + idx) * 0.08 * burst,
    z: lerp(-1.8, targetZ, burst),
    rx: lerp(0, -0.18 + Math.sin(spiralAngle) * 0.08, burst),
    ry: lerp(0, -Math.cos(spiralAngle) * 0.18, burst),
    rz: lerp(0, Math.sin(spiralAngle) * 0.06, burst),
    scale: lerp(
      0.16,
      (0.56 - u * 0.16) * (isMobile ? 0.76 : 0.94),
      burst
    ),
    opacity: smoothstep(0.02, 0.35, explosion) * (0.95 - u * 0.12),
    softness: lerp(0.8, u * 0.12, burst),
    glow: lerp(0.9, 0.42 + (1 - u) * 0.22, burst),
  };
}

/**
 * Scene 03: Infinite Cylindrical Photo Tunnel
 */
function getTunnelPose(
  idx: number,
  total: number,
  tunnelProgress: number,
  time: number,
  isMobile: boolean
): CardPose {
  const angle = idx * 0.95 + time * 0.14;
  const radius = (isMobile ? 2.9 : 4.2) + (idx % 3) * 0.55;
  const spacing = 0.68;
  const baseZ = 5.0 - idx * spacing + tunnelProgress * 18.0;
  const span = total * spacing;
  const wrappedZ = ((((baseZ + span * 0.72) % span) + span) % span) - span * 0.72;

  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius * (isMobile ? 1.12 : 0.8);

  const distFade = clamp(1 - Math.abs(wrappedZ) / 21, 0.08, 1);

  return {
    x,
    y,
    z: wrappedZ,
    rx: Math.sin(angle) * 0.08,
    ry: -Math.atan2(x, 8) * 0.75,
    rz: Math.cos(angle) * 0.07,
    scale: (0.62 + (idx % 4) * 0.07) * (isMobile ? 0.8 : 0.95),
    opacity: distFade,
    softness: clamp(Math.abs(wrappedZ) / 22, 0, 0.65),
    glow: 0.2 + distFade * 0.25,
  };
}

/**
 * Scene 04: Floating Photo Galaxy (Orbital Planetary Rings)
 */
function getGalaxyPose(
  idx: number,
  total: number,
  time: number,
  isMobile: boolean
): CardPose {
  const ring = idx % 4;
  const ringSpeed =
    ring === 0 ? 0.09 : ring === 1 ? -0.065 : ring === 2 ? 0.045 : -0.032;
  const ringRadius =
    (ring === 0 ? 3.8 : ring === 1 ? 6.0 : ring === 2 ? 8.4 : 10.8) *
    (isMobile ? 0.72 : 1);
  const angle = (idx / total) * Math.PI * 2 * 3.1 + time * ringSpeed;
  const elevation = ((idx % 7) - 3) * (isMobile ? 0.88 : 0.78);

  return {
    x: Math.cos(angle) * ringRadius,
    y: elevation + Math.sin(time * 0.5 + idx) * 0.14,
    z: Math.sin(angle) * ringRadius - 2.2,
    rx: Math.sin(time * 0.3 + idx) * 0.06,
    ry: -angle + Math.PI * 0.5,
    rz: Math.cos(time * 0.35 + idx) * 0.04,
    scale: (0.58 + (3 - ring) * 0.09) * (isMobile ? 0.76 : 0.92),
    opacity: 0.94,
    softness: ring * 0.08,
    glow: 0.24,
  };
}

/**
 * Scene 05: The Cinematic Portrait (1 selected photo commands the frame)
 */
function getPortraitPose(
  idx: number,
  total: number,
  spotlightIdx: number,
  time: number,
  isMobile: boolean
): CardPose {
  if (idx === spotlightIdx) {
    return {
      x: 0,
      y: isMobile ? 0.25 : 0.05,
      z: 1.45,
      rx: Math.sin(time * 0.45) * 0.025,
      ry: Math.cos(time * 0.38) * 0.035,
      rz: 0,
      scale: isMobile ? 1.24 : 1.55,
      opacity: 1,
      softness: 0,
      glow: 0.65,
    };
  }

  const angle = (idx / total) * Math.PI * 2 * 2.0;
  const outerR = isMobile ? 6.8 : 10.6;
  return {
    x: Math.cos(angle) * outerR,
    y: Math.sin(angle) * outerR * 0.65,
    z: -7.5 - (idx % 5) * 1.3,
    rx: 0,
    ry: (idx % 2 === 0 ? 1 : -1) * 0.3,
    rz: 0,
    scale: 0.55,
    opacity: 0.14,
    softness: 0.85,
    glow: 0.08,
  };
}

/**
 * Scene 06: The Real Galaxy ("Your Smile Is My Whole World To Me")
 * 4 sweeping logarithmic Milky Way arms + glowing galactic core, rotating smoothly on scroll.
 */
function getJourneyPose(
  idx: number,
  total: number,
  journeyT: number,
  time: number,
  isMobile: boolean
): CardPose {
  // Lead smiling portrait shines right at the galactic core
  if (idx === 0) {
    return {
      x: 0,
      y: (isMobile ? 0.65 : 0.45) + Math.sin(time * 0.6) * 0.06,
      z: -0.6,
      rx: Math.sin(time * 0.4) * 0.03,
      ry: Math.cos(time * 0.35) * 0.05,
      rz: 0,
      scale: isMobile ? 0.92 : 1.12,
      opacity: 1,
      softness: 0,
      glow: 0.92,
    };
  }

  const arm = (idx - 1) % 4;
  const armIndex = Math.floor((idx - 1) / 4);
  const perArm = Math.max(1, Math.ceil((total - 1) / 4));
  const u = armIndex / perArm; // 0 (inner core) -> 1 (outer spiral rim)

  const armAngle =
    arm * (Math.PI / 2) +
    u * Math.PI * 2.45 +
    journeyT * 0.95 +
    time * 0.055 +
    (seededRandom(idx + 503) - 0.5) * 0.2;
  const radius = (1.65 + Math.pow(u, 0.88) * 8.4) * (isMobile ? 0.62 : 1.02);

  const flatX = Math.cos(armAngle) * radius;
  const flatZ = Math.sin(armAngle) * radius;

  // Tilted galactic plane (~30 deg pitch + ~8 deg roll) so the full spiral galaxy shines
  const x = flatX;
  const y =
    flatZ * (isMobile ? 0.56 : 0.46) +
    flatX * 0.12 +
    (isMobile ? 0.6 : 0.4) +
    (seededRandom(idx + 607) - 0.5) * 0.36;
  const z = -2.4 + flatZ * 0.8 - u * 1.4;

  return {
    x,
    y,
    z,
    rx: -0.18 + Math.sin(armAngle) * 0.05,
    ry: -Math.cos(armAngle) * 0.14,
    rz: 0.06 + Math.sin(armAngle) * 0.04,
    scale: (0.54 - u * 0.17) * (isMobile ? 0.78 : 0.94),
    opacity: 0.96 - u * 0.14,
    softness: u * 0.14,
    glow: 0.35 + (1 - u) * 0.4,
  };
}

/**
 * Scene 07: Golden Halo Crown ("You are my Laxmi ❤️")
 */
function getHaloCrownPose(
  idx: number,
  total: number,
  time: number,
  isMobile: boolean
): CardPose {
  const layer = idx % 2;
  const angle = (idx / total) * Math.PI * 2 * 2.0 + time * (layer === 0 ? 0.08 : -0.06);
  const rxRadius = (layer === 0 ? 4.6 : 6.4) * (isMobile ? 0.68 : 1.0);
  const ryRadius = (layer === 0 ? 2.8 : 3.9) * (isMobile ? 0.85 : 1.0);

  return {
    x: Math.cos(angle) * rxRadius,
    y: Math.sin(angle) * ryRadius + (isMobile ? 0.45 : 0.25),
    z: Math.sin(angle * 2) * 1.4 - 2.6 - layer * 1.2,
    rx: Math.sin(time * 0.4 + idx) * 0.05,
    ry: -Math.cos(angle) * 0.16,
    rz: Math.sin(angle) * 0.04,
    scale: (layer === 0 ? 0.46 : 0.38) * (isMobile ? 0.78 : 0.94),
    opacity: layer === 0 ? 0.92 : 0.62,
    softness: layer * 0.18,
    glow: 0.48 + Math.sin(time * 1.4 + idx * 0.3) * 0.15,
  };
}

/**
 * Scene 08: The Final Universe (3D Glowing Heart-Shaped Constellation)
 */
function getHeartConstellationPose(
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
  // Subtle alternating inner/outer thickness so 78 frames look luminous without crowding
  const radialOffset = 1 + ((idx % 3) - 1) * 0.08;

  return {
    x: hx * heartScale * radialOffset,
    y: hy * heartScale * radialOffset + (isMobile ? 1.55 : 1.35),
    z: Math.sin(t * 4 + time * 0.4) * 0.85 - 0.8 - (idx % 3) * 0.28,
    rx: Math.sin(time * 0.5 + idx) * 0.05,
    ry: Math.cos(time * 0.45 + idx) * 0.08,
    rz: 0,
    scale: (isMobile ? 0.26 : 0.34) * (0.88 + (idx % 3) * 0.08),
    opacity: 0.94,
    softness: 0.04,
    glow: 0.52 + Math.sin(time * 1.6 + idx * 0.4) * 0.18,
  };
}

export function computeCardPose(
  idx: number,
  total: number,
  filmProgress: number, // 0..6
  introArrive: number, // 0..1 (Scene 01 arrival before Enter)
  explosionBurst: number, // 0..1 (triggered on Enter)
  spotlightIdx: number,
  time: number,
  isMobile: boolean
): CardPose {
  // Before Enter or very early Scene 01 -> 02
  if (filmProgress <= 0.001 && explosionBurst < 0.999) {
    if (idx === 0) {
      const emerge = smoothstep(0, 1, introArrive);
      const introLead: CardPose = {
        x: 0,
        y: (isMobile ? 0.55 : 0.35) + Math.sin(time * 0.65) * 0.06,
        z: lerp(-12, 0.5, emerge),
        rx: Math.sin(time * 0.4) * 0.04,
        ry: lerp(-0.55, 0.06, emerge) + Math.cos(time * 0.35) * 0.05,
        rz: 0,
        scale: lerp(0.55, isMobile ? 1.15 : 1.38, emerge),
        opacity: smoothstep(0.05, 0.55, introArrive),
        softness: lerp(0.95, 0.02, emerge),
        glow: lerp(0.2, 0.78, emerge),
      };
      if (explosionBurst <= 0.001) return introLead;
      return lerpPose(
        introLead,
        getIntroExplosionPose(idx, total, explosionBurst, time, isMobile),
        explosionBurst
      );
    }
    return getIntroExplosionPose(idx, total, explosionBurst, time, isMobile);
  }

  const p = clamp(filmProgress, 0, 7);
  const seg = Math.min(Math.floor(p), 6);
  const localT = smoothstep(0, 1, p - seg);

  const poseForSegment = (s: number): CardPose => {
    switch (s) {
      case 0:
        return getIntroExplosionPose(idx, total, Math.max(explosionBurst, 0.35), time, isMobile);
      case 1:
        return getIntroExplosionPose(idx, total, 1, time, isMobile);
      case 2:
        return getTunnelPose(idx, total, clamp(p - 1.5, 0, 1.5), time, isMobile);
      case 3:
        return getGalaxyPose(idx, total, time, isMobile);
      case 4:
        return getPortraitPose(idx, total, spotlightIdx, time, isMobile);
      case 5:
        return getJourneyPose(idx, total, clamp(p - 4.5, 0, 1), time, isMobile);
      case 6:
        return getHaloCrownPose(idx, total, time, isMobile);
      case 7:
      default:
        return getHeartConstellationPose(idx, total, time, isMobile);
    }
  };

  return lerpPose(poseForSegment(seg), poseForSegment(seg + 1), localT);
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

  const p = clamp(filmProgress, 0, 7);
  const seg = Math.min(Math.floor(p), 6);
  const localT = smoothstep(0, 1, p - seg);

  const camForScene = (s: number): CameraPose => {
    switch (s) {
      case 0:
        return {
          x: 0,
          y: 0,
          z: isMobile ? 8.2 : 6.2,
          lookX: 0,
          lookY: 0,
          lookZ: -1,
          roll: 0,
        };
      case 1:
        return {
          x: Math.sin(time * 0.24) * 0.45,
          y: (isMobile ? 0.45 : 0.25) + Math.cos(time * 0.2) * 0.25,
          z: isMobile ? 11.8 : 9.4,
          lookX: 0,
          lookY: isMobile ? 0.35 : 0.2,
          lookZ: -1.8,
          roll: Math.sin(time * 0.18) * 0.025,
        };
      case 2:
        return {
          x: Math.sin(time * 0.35) * 0.45,
          y: Math.cos(time * 0.3) * 0.35,
          z: isMobile ? 7.4 : 6.2,
          lookX: 0,
          lookY: 0,
          lookZ: -14,
          roll: Math.sin(time * 0.22) * 0.05,
        };
      case 3: {
        const orbit = time * 0.1;
        return {
          x: Math.sin(orbit) * 2.4,
          y: 0.7 + Math.sin(time * 0.2) * 0.35,
          z: isMobile ? 13.6 : 11.2,
          lookX: 0,
          lookY: 0,
          lookZ: -2,
          roll: 0,
        };
      }
      case 4:
        return {
          x: 0,
          y: isMobile ? 0.2 : 0.05,
          z: isMobile ? 6.6 : 5.0,
          lookX: 0,
          lookY: isMobile ? 0.2 : 0.05,
          lookZ: 1.4,
          roll: 0,
        };
      case 5: {
        const jt = clamp(p - 4.5, 0, 1);
        return {
          x: Math.sin(jt * Math.PI * 0.8 + time * 0.14) * (isMobile ? 0.65 : 1.15),
          y: (isMobile ? 0.75 : 0.55) + Math.cos(jt * Math.PI) * 0.25,
          z: isMobile ? 13.6 : 10.6,
          lookX: 0,
          lookY: isMobile ? 0.5 : 0.35,
          lookZ: -2.0,
          roll: 0.04,
        };
      }
      case 6:
        return {
          x: Math.sin(time * 0.2) * 0.35,
          y: isMobile ? 0.2 : 0.1,
          z: isMobile ? 13.8 : 10.8,
          lookX: 0,
          lookY: isMobile ? 0.2 : 0.1,
          lookZ: -2.2,
          roll: 0,
        };
      case 7:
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

  return lerpCamera(camForScene(seg), camForScene(seg + 1), localT);
}
