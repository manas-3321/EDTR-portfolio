import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, getDriveThumbnailUrl } from '../data/portfolioData';

/**
 * Signature Moment 5: Asymmetric All Work grid.
 * - Category filter hides any category with 0 videos automatically.
 * - Cards tilt slightly on hover (desktop) and spotlight subtly on scroll (mobile).
 * - Exact aspect ratios respected inside uncropped media frames.
 */
export default function AllWork({ videos, onSelect }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [inViewIds, setInViewIds] = useState({});
  const cardRefs = useRef({});

  // Only show categories that actually have videos
  const availableCategories = useMemo(
    () => CATEGORIES.filter((cat) => videos.some((v) => v.category === cat)),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return videos;
    return videos.filter((v) => v.category === activeCategory);
  }, [videos, activeCategory]);

  // Subtle mobile spotlight effect when cards enter the viewport center
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setInViewIds((prev) => {
          const next = { ...prev };
          entries.forEach((entry) => {
            const id = entry.target.getAttribute('data-video-id');
            if (id) next[id] = entry.isIntersecting;
          });
          return next;
        });
      },
      { threshold: 0.45 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredVideos]);

  const handleTilt = (e, el) => {
    if (!el || window.innerWidth < 768) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };

  const resetTilt = (el) => {
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <section id="all-work" className="all-work suite-section">
      <div className="suite-section-head suite-section-head--split">
        <div>
          <span className="suite-kicker">V3 / ARCHIVE</span>
          <h2 className="suite-heading">ALL WORK</h2>
        </div>

        {availableCategories.length > 0 && (
          <div className="suite-filters" role="tablist" aria-label="Filter edits by category">
            {['All', ...availableCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`suite-filter ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="asym-grid">
        {filteredVideos.map((video, idx) => {
          const thumbSrc =
            video.thumbnail || (video.driveId ? getDriveThumbnailUrl(video.driveId, 900) : '');
          const ratioLabel = video.aspectRatio ? video.aspectRatio.replaceAll(' ', '') : '';
          const isVertical = ratioLabel === '9/16';
          const isWide = idx === 0 || idx === 3;

          return (
            <article
              key={video.id}
              data-video-id={video.id}
              ref={(el) => {
                cardRefs.current[video.id] = el;
              }}
              className={`work-reel ${isWide ? 'work-reel--wide' : ''} ${
                isVertical ? 'work-reel--tall' : ''
              } ${inViewIds[video.id] ? 'is-inview' : ''}`}
              onMouseMove={(e) => handleTilt(e, cardRefs.current[video.id])}
              onMouseLeave={() => resetTilt(cardRefs.current[video.id])}
              onClick={() => onSelect(video)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(video);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Play ${video.title} (${video.category})`}
            >
              <div className="work-reel__media">
                {thumbSrc ? (
                  <>
                    <img
                      src={thumbSrc}
                      alt=""
                      className="work-reel__blur"
                      loading="lazy"
                      aria-hidden="true"
                    />
                    <img
                      src={thumbSrc}
                      alt={video.title}
                      className="work-reel__thumb"
                      loading="lazy"
                    />
                  </>
                ) : (
                  <div className="best-stage__missing">No thumbnail</div>
                )}

                <div className="work-reel__overlay">
                  <span className="work-reel__play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                  </span>
                </div>

                <div className="work-reel__top-tags">
                  <span className="suite-chip">{video.category.toUpperCase()}</span>
                  {ratioLabel && <span className="suite-chip">{ratioLabel}</span>}
                </div>
              </div>

              <div className="work-reel__body">
                <h3 className="work-reel__title">{video.title}</h3>
                <p className="work-reel__desc">{video.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
