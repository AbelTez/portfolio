import { useEffect } from 'react';

/** Fraction of a wheel notch actually travelled — lower means slower. */
const WHEEL_FACTOR = 0.42;
/** How fast the page catches up to the target — lower means a longer glide. */
const EASE = 0.062;
/** Firefox reports wheel deltas in lines rather than pixels. */
const LINE_HEIGHT = 16;

/**
 * Damped page scrolling.
 *
 * Each wheel notch nudges a target offset, and the page eases toward it on
 * every frame instead of jumping. The result is a slow, continuous glide that
 * lets each section hold the screen longer — without padding the layout with
 * empty space.
 *
 * Deliberately left alone: touch devices (native momentum already feels
 * right), pinch-zoom, keyboard and anchor navigation (CSS `scroll-behavior:
 * smooth` still handles those), and any open modal, whose own scroll container
 * must keep working natively.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let animating = false;
    /** The last offset we wrote, used to tell our scrolls from everyone else's. */
    let lastWritten = Math.round(window.scrollY);

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    // Bypass the CSS smooth-scroll so our own easing is the only animation.
    const jumpTo = (top: number) => {
      lastWritten = Math.round(top);
      window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      animating = false;
    };

    const step = () => {
      const delta = target - current;

      if (Math.abs(delta) < 0.4) {
        current = target;
        jumpTo(current);
        stop();
        return;
      }

      current += delta * EASE;
      jumpTo(current);
      frame = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (animating) return;
      animating = true;
      frame = window.requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      // A modal is open: let its own scroll container handle the wheel.
      if (document.body.style.overflow === 'hidden') return;

      const element = event.target as HTMLElement | null;
      if (element?.closest('.drawer-scroll')) return;

      event.preventDefault();

      const distance =
        event.deltaMode === 1 ? event.deltaY * LINE_HEIGHT : event.deltaY;

      target = Math.min(
        Math.max(target + distance * WHEEL_FACTOR, 0),
        maxScroll(),
      );
      start();
    };

    // Anything that moves the page without going through us — a scrollbar
    // drag, the keyboard, an anchor click, scrollIntoView — wins immediately.
    // Without this, a glide still in flight would drag the page back.
    const onScroll = () => {
      const position = Math.round(window.scrollY);
      if (animating && Math.abs(position - lastWritten) <= 2) return;
      stop();
      target = current = window.scrollY;
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
