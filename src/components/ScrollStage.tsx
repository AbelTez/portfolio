import { useMemo, useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ALIGN_CLASS,
  EASE_OUT_EXPO,
  getStageChoreography,
} from '../utils/stageMotion';

interface ScrollStageProps {
  /** Stable seed — use the item index so the motion never reshuffles. */
  seed: number;
  children: ReactNode;
  /** Width of the card inside the stage. */
  widthClass?: string;
  /**
   * Stage height. Roughly one screenful — just enough that cards arrive one at
   * a time without opening dead gaps between them. Dwell time comes from the
   * damped scrolling in useSmoothScroll, not from extra distance.
   */
  minHeightClass?: string;
  /** Idle wave motion while the card sits on screen. */
  wave?: boolean;
  /** Small counter rendered beside the card, e.g. "01 / 10". */
  counter?: string;
}

/**
 * A full-screenful stage holding exactly one card.
 *
 * Three nested layers each own one kind of motion so they never fight over the
 * same transform: the outer layer drifts with scroll, the middle layer performs
 * the one-shot reveal from a seeded direction, and the inner layer waves gently
 * forever. Because every stage is about a screen tall, no two cards are ever
 * fully on screen together — each one announces itself alone.
 */
export function ScrollStage({
  seed,
  children,
  widthClass = 'w-full max-w-3xl',
  minHeightClass = 'min-h-[88vh]',
  wave = true,
  counter,
}: ScrollStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const choreography = useMemo(() => getStageChoreography(seed), [seed]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const rawX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion
      ? [0, 0, 0]
      : [choreography.driftX, 0, -choreography.driftX],
  );
  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion
      ? [0, 0]
      : [choreography.driftY, -choreography.driftY],
  );

  // Springs keep the scroll-linked travel buttery instead of pixel-locked.
  const driftX = useSpring(rawX, { stiffness: 58, damping: 22, mass: 0.7 });
  const driftY = useSpring(rawY, { stiffness: 58, damping: 22, mass: 0.7 });

  return (
    <div
      ref={stageRef}
      className={`flex ${minHeightClass} items-center ${
        ALIGN_CLASS[choreography.align]
      }`}
    >
      <motion.div style={{ x: driftX, y: driftY }} className={widthClass}>
        <motion.div
          initial={{
            opacity: 0,
            x: choreography.from.x,
            y: choreography.from.y,
            rotate: choreography.rotate,
            scale: choreography.scale,
            filter: 'blur(14px)',
          }}
          whileInView={{
            opacity: 1,
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            filter: 'blur(0px)',
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            animate={
              wave && !prefersReducedMotion
                ? {
                    y: [
                      0,
                      -choreography.waveY,
                      0,
                      choreography.waveY * 0.78,
                      0,
                    ],
                  }
                : undefined
            }
            transition={
              wave && !prefersReducedMotion
                ? {
                    duration: choreography.wavePeriod,
                    delay: choreography.waveDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : undefined
            }
          >
            {counter && (
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="mb-4 flex items-center gap-3 pl-1"
              >
                <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--accent)]">
                  {counter}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-12 bg-gradient-to-r from-[var(--accent-glow)] to-transparent"
                />
              </motion.div>
            )}
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
