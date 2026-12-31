import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getDriveThumbnailUrl } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Moment 4: Best Edits — full-screen scroll takeovers.
 * Each of the 3 featured edits occupies a full cinematic viewport with:
 * - Uncropped thumbnail frame (object-fit: contain) over a subtle blurred ambient bleed
 * - Giant condensed title sliding in via GSAP ScrollTrigger
 * - Prominent play button that opens the popup player with sound
 * Content remains fully visible even if JS animations are skipped or reduced motion is on.
 */
export default function BestEdits({ videos, onSelect }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray('.best-stage');
      stages.forEach((stage) => {
        const title = stage.querySelector('.best-stage__title');
        const media = stage.querySelector('.best-stage__frame');

        if (title) {
          gsap.from(title, {
            x: -44,
            opacity: 0.25,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: stage,
              start: 'top 78%',
              once: true,
            },
          });
        }

        if (media) {
          gsap.from(media, {
            scale: 0.96,
            y: 20,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: stage,
              start: 'top 80%',
              once: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [videos.length]);

  return (
    <section id="best-edits" ref={containerRef} className="best-edits">
      <div className="suite-section-head">
        <span className="suite-kicker">V2 / FEATURED CUTS</span>
        <h2 className="suite-heading">BEST EDITS</h2>
        <p className="suite-subhead">
          Three signature cuts — tap any frame to play with sound.
        </p>
      </div>

      {videos.map((video, idx) => {
        const thumbSrc =
          video.thumbnail || (video.driveId ? getDriveThumbnailUrl(video.driveId, 1200) : '');
        const ratioLabel = video.aspectRatio ? video.aspectRatio.replaceAll(' ', '') : '';
        const number = String(idx + 1).padStart(2, '0');

        return (
          <article
            key={video.id}
            className={`best-stage ${idx % 2 === 1 ? 'best-stage--alt' : ''}`}
          >
            {/* Full-bleed atmospheric backdrop */}
            {thumbSrc && (
              <div className="best-stage__bg" aria-hidden="true">
                <img src={thumbSrc} alt="" loading="lazy" />
                <div className="best-stage__scrim" />
              </div>
            )}

            {/* Sparing light-leak accent between full-screen chapters */}
            <div className="light-leak" aria-hidden="true" />

            <div className="best-stage__content">
              <div className="best-stage__meta">
                <div className="best-stage__badges">
                  <span className="suite-chip suite-chip--accent">CUT {number}</span>
                  <span className="suite-chip">{video.category.toUpperCase()}</span>
                  {ratioLabel && <span className="suite-chip">{ratioLabel}</span>}
                </div>

                <h3 className="best-stage__title">{video.title}</h3>
                <p className="best-stage__desc">{video.description}</p>

                <button
                  type="button"
                  className="cine-btn cine-btn--primary best-stage__play-btn"
                  onClick={() => onSelect(video)}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                  </svg>
                  <span>Play edit</span>
                </button>
              </div>

              <button
                type="button"
                className="best-stage__frame"
                onClick={() => onSelect(video)}
                aria-label={`Play ${video.title}`}
              >
                <div
                  className="best-stage__media-box"
                  style={{ aspectRatio: video.aspectRatio || '16 / 9' }}
                >
                  {thumbSrc ? (
                    <img
                      src={thumbSrc}
                      alt={video.title}
                      loading="lazy"
                      className="best-stage__thumb"
                    />
                  ) : (
                    <div className="best-stage__missing">No thumbnail</div>
                  )}
                  <span className="best-stage__play-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                  </span>
                </div>
                <span className="best-stage__frame-tag">CLICK TO WATCH · SOUND ON</span>
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}
