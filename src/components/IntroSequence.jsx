import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Signature Moment 1: Intro (under 2 seconds, skippable).
 * - Counts up a crisp editing-suite timecode (00:00:00:00 → 00:00:01:24)
 * - Fires an electric razor cut line across the center
 * - Splits the screen open (top & bottom blades) to reveal the hero showreel
 * - Respects prefers-reduced-motion
 */
export default function IntroSequence({ onComplete, runId = 0 }) {
  const rootRef = useRef(null);
  const topBladeRef = useRef(null);
  const bottomBladeRef = useRef(null);
  const lineRef = useRef(null);
  const hudRef = useRef(null);
  const flashRef = useRef(null);
  const tlRef = useRef(null);
  const [timecode, setTimecode] = useState('00:00:00:00');
  const [done, setDone] = useState(false);

  const finishImmediately = () => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    setDone(true);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    setDone(false);

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      if (onComplete) onComplete();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const counter = { frame: 0 };

      const formatTC = (totalFrames) => {
        const clamped = Math.max(0, Math.min(48, Math.round(totalFrames)));
        const sec = Math.floor(clamped / 24);
        const fr = clamped % 24;
        return `00:00:${String(sec).padStart(2, '0')}:${String(fr).padStart(2, '0')}`;
      };

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          if (onComplete) onComplete();
        },
      });
      tlRef.current = tl;

      // 1. Timecode ticks up rapidly (0.00s → 0.85s)
      tl.to(counter, {
        frame: 48,
        duration: 0.85,
        ease: 'power2.inOut',
        onUpdate: () => setTimecode(formatTC(counter.frame)),
      })
        // 2. Razor cut line slices across the frame (0.25s → 0.85s)
        .fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, duration: 0.58, ease: 'expo.inOut' },
          0.25
        )
        // 3. Fade HUD right at the cut
        .to(
          hudRef.current,
          { opacity: 0, y: -8, duration: 0.14, ease: 'power2.out' },
          0.86
        )
        // 4. Quick subtle violet flash on cut
        .fromTo(
          flashRef.current,
          { opacity: 0 },
          { opacity: 0.35, duration: 0.08, ease: 'power2.out' },
          0.88
        )
        .to(
          flashRef.current,
          { opacity: 0, duration: 0.28, ease: 'power2.out' },
          0.96
        )
        // 5. Screen splits open to reveal the showreel (0.90s → 1.58s)
        .to(
          topBladeRef.current,
          { yPercent: -102, duration: 0.66, ease: 'expo.inOut' },
          0.92
        )
        .to(
          bottomBladeRef.current,
          { yPercent: 102, duration: 0.66, ease: 'expo.inOut' },
          0.92
        )
        .to(
          lineRef.current,
          { opacity: 0, scaleY: 3, duration: 0.22, ease: 'power2.out' },
          0.94
        );
    }, rootRef);

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        finishImmediately();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      ctx.revert();
      tlRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="intro"
      role="dialog"
      aria-label="Intro sequence"
      onClick={finishImmediately}
    >
      <div ref={topBladeRef} className="intro__blade intro__blade--top" />
      <div ref={bottomBladeRef} className="intro__blade intro__blade--bottom" />
      <div ref={lineRef} className="intro__cut-line" />
      <div ref={flashRef} className="intro__flash" />

      <div ref={hudRef} className="intro__hud">
        <span className="intro__label">
          <span className="rec-dot" aria-hidden="true" />
          INSIDE THE EDIT
        </span>
        <div className="intro__timecode">{timecode}</div>
        <span className="intro__sub">24 FPS · REEL CUT</span>
      </div>

      <button
        type="button"
        className="intro__skip"
        onClick={(e) => {
          e.stopPropagation();
          finishImmediately();
        }}
      >
        Skip intro ↗
      </button>
    </div>
  );
}
