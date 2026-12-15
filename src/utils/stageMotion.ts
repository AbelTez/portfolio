/**
 * Deterministic pseudo-randomness for scroll choreography.
 *
 * Every card needs to arrive from its own unpredictable direction and settle at
 * its own off-centre resting position, but React may re-render a card many
 * times. Seeding from the item index keeps each card's personality stable
 * across renders (and identical between builds) while still looking random.
 */
function hashSeed(seed: number): number {
  let t = Math.imul(seed + 0x6d2b79f5, 0x9e3779b9);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Stable random float in [min, max) derived from a seed and a channel. */
export function seededRange(
  seed: number,
  channel: number,
  min: number,
  max: number,
): number {
  return min + hashSeed(seed * 97 + channel * 7919) * (max - min);
}

export type StageAlignment = 'start' | 'center' | 'end';

export interface StageChoreography {
  /** Entry offset in px — the card flies in from here. */
  from: { x: number; y: number };
  /** Entry rotation in degrees. */
  rotate: number;
  /** Entry scale. */
  scale: number;
  /** Where the card rests horizontally inside its stage. */
  align: StageAlignment;
  /** Scroll-linked horizontal drift amplitude in px. */
  driftX: number;
  /** Scroll-linked vertical drift amplitude in px. */
  driftY: number;
  /** Idle wave amplitude in px. */
  waveY: number;
  /** Idle wave period in seconds. */
  wavePeriod: number;
  /** Idle wave start offset in seconds. */
  waveDelay: number;
}

const ALIGNMENTS: StageAlignment[] = ['start', 'center', 'end'];

/**
 * Builds one card's full motion personality: an entry vector pointing outward
 * from a random angle, a resting alignment, scroll drift, and an idle wave.
 */
export function getStageChoreography(seed: number): StageChoreography {
  const angle = seededRange(seed, 1, 0, Math.PI * 2);
  const distance = seededRange(seed, 2, 150, 290);

  // Flatten the vector vertically so cards mostly sweep in from the sides
  // rather than shooting far up or down past their own stage.
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance * 0.55;

  return {
    from: { x: Math.round(x), y: Math.round(y) },
    rotate: seededRange(seed, 3, -7, 7),
    scale: seededRange(seed, 4, 0.82, 0.92),
    align: ALIGNMENTS[Math.floor(seededRange(seed, 5, 0, ALIGNMENTS.length))],
    driftX: Math.round(seededRange(seed, 6, -46, 46)),
    driftY: Math.round(seededRange(seed, 7, 26, 64)),
    waveY: seededRange(seed, 8, 6, 13),
    wavePeriod: seededRange(seed, 9, 7, 11.5),
    waveDelay: seededRange(seed, 10, 0, 4),
  };
}

export const ALIGN_CLASS: Record<StageAlignment, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

/** Shared easing for every reveal in the site. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
