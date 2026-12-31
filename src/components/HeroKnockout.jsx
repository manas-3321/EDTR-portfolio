import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE_CONFIG, VIDEOS, getDriveThumbnailUrl } from '../data/portfolioData';

/**
 * Signature Moment 2: Full-screen showreel Hero with giant knockout text.
 * The video/showreel shines directly through the condensed "MANAS KUMAR"
 * letterforms using CSS multiply compositing — smooth on mid-range Android.
 */
export default function HeroKnockout({ introDone, onReplayIntro }) {
  const heroRef = useRef(null);
  const hudRef = useRef(null);
  const [frameIndex, setFrameIndex] = useState(0);

  const showreelFrames = useMemo(
    () =>
      VIDEOS.filter((v) => v.featured)
        .map((v) => v.thumbnail || (v.driveId ? getDriveThumbnailUrl(v.driveId, 1200) : ''))
        .filter(Boolean),
    []
  );

  // Subtle crossfade when no direct .mp4 showreel URL is set yet
  useEffect(() => {
    if (SITE_CONFIG.heroShowreelUrl || showreelFrames.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % showreelFrames.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [showreelFrames.length]);

  // Crisp subtle entrance for Hero HUD once intro splits open
  useEffect(() => {
    if (!introDone || !hudRef.current) return undefined;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-hud-item', {
        y: 16,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [introDone]);

  const [firstName, ...restName] = SITE_CONFIG.name.toUpperCase().split(' ');
  const lastName = restName.join(' ');

  return (
    <section id="hero" ref={heroRef} className="hero-cine">
      {/* Layer 1: Live showreel (direct .mp4 when set, or animated featured montage frames) */}
      <div className="hero-cine__media" aria-hidden="true">
        {SITE_CONFIG.heroShowreelUrl ? (
          <video
            src={SITE_CONFIG.heroShowreelUrl}
            className="hero-cine__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          showreelFrames.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`hero-cine__frame ${idx === frameIndex ? 'is-active' : ''}`}
            />
          ))
        )}
      </div>

      {/* Layer 2: Knockout text mask — solid near-black frame with pure white letters revealing the live showreel */}
      <div className="hero-cine__mask" aria-hidden="true">
        <div className="hero-cine__display">
          <span>{firstName}</span>
          {lastName && <span>{lastName}</span>}
        </div>
      </div>

      {/* Layer 2b: Razor-thin stroke outline so letterforms stay crisp even on dark showreel frames */}
      <div className="hero-cine__outline" aria-hidden="true">
        <div className="hero-cine__display hero-cine__display--stroke">
          <span>{firstName}</span>
          {lastName && <span>{lastName}</span>}
        </div>
      </div>

      {/* Subtle violet ambient glow + edge framing */}
      <div className="hero-cine__vignette" aria-hidden="true" />
      <div className="hero-cine__glow" aria-hidden="true" />

      {/* Accessible real H1 for screen readers / SEO */}
      <h1 className="sr-only">
        {SITE_CONFIG.name} — {SITE_CONFIG.role}
      </h1>

      {/* Layer 3: Razor-sharp editing-suite HUD & CTA */}
      <div ref={hudRef} className="hero-cine__hud">
        <div className="hero-cine__top hero-hud-item">
          <div className="hero-cine__tag">
            <span className="rec-dot" aria-hidden="true" />
            <span>{SITE_CONFIG.handle.toUpperCase()}</span>
            <span className="hud-sep">/</span>
            <span>{SITE_CONFIG.role.toUpperCase()}</span>
          </div>

          <div className="hero-cine__top-right">
            <span className="hero-cine__spec">24 FPS · 16:9 / 9:16</span>
            <button
              type="button"
              className="replay-btn"
              onClick={onReplayIntro}
              title="Replay intro cut"
            >
              ↺ Intro
            </button>
          </div>
        </div>

        <div className="hero-cine__bottom">
          <div className="hero-cine__copy hero-hud-item">
            <p className="hero-cine__eyebrow">
              {SITE_CONFIG.location} · Anime &amp; Movie Montages
            </p>
            <p className="hero-cine__tagline">{SITE_CONFIG.tagline}</p>
          </div>

          <div className="hero-cine__actions hero-hud-item">
            <a href="#best-edits" className="cine-btn cine-btn--primary">
              <span>Watch my work</span>
              <span className="cine-btn__arrow" aria-hidden="true">↓</span>
            </a>
            <a href="#contact" className="cine-btn cine-btn--ghost">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Subtle corner crop marks like an editing monitor */}
      <span className="crop-mark crop-mark--tl" aria-hidden="true" />
      <span className="crop-mark crop-mark--tr" aria-hidden="true" />
      <span className="crop-mark crop-mark--bl" aria-hidden="true" />
      <span className="crop-mark crop-mark--br" aria-hidden="true" />
    </section>
  );
}
