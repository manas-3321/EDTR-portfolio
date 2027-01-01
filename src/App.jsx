import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIES,
  SERVICES,
  SITE_CONFIG,
  SKILLS_AND_TOOLS,
  VIDEOS,
  getDriveThumbnailUrl,
} from './data/portfolioData';
import VideoModal from './components/VideoModal';

/**
 * Hand-drawn SVG torn-paper edge divider.
 */
function TornEdge({ position = 'bottom', fill = '#0D0B0A' }) {
  return (
    <svg
      className={`torn-edge torn-edge--${position}`}
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={
          position === 'bottom'
            ? 'M0,18 L34,26 L72,12 L118,28 L164,14 L212,24 L268,9 L318,29 L374,16 L432,27 L488,11 L546,25 L604,13 L660,30 L724,15 L780,26 L842,10 L902,28 L964,14 L1022,25 L1082,12 L1138,27 L1200,14 L1200,44 L0,44 Z'
            : 'M0,26 L38,16 L86,31 L138,14 L196,29 L254,15 L312,30 L374,12 L438,27 L496,15 L558,31 L624,13 L686,28 L748,14 L812,29 L874,16 L936,30 L998,14 L1058,27 L1118,15 L1164,28 L1200,18 L1200,0 L0,0 Z'
        }
        fill={fill}
      />
    </svg>
  );
}

/**
 * Unique visual theme per edit poster (colour pulled from each edit's mood + angle + title style).
 */
const POSTER_THEMES = {
  'aayush-pursuit': {
    bg: 'linear-gradient(160deg, #1b1d22 0%, #0e0f12 60%, #1d2026 100%)',
    accent: '#c8d2de',
    shadow: 'rgba(130, 146, 166, 0.34)',
    tilt: '-1.6deg',
    titleStyle: 'serif',
    note: 'raw velocity · 4:3',
    tape: 'left-right',
  },
  'homelander-2': {
    bg: 'linear-gradient(160deg, #241214 0%, #120b0c 58%, #2e1512 100%)',
    accent: '#d95a1b',
    shadow: 'rgba(142, 27, 22, 0.5)',
    tilt: '1.8deg',
    titleStyle: 'condensed',
    note: 'cut to rhythm · 1:1',
    tape: 'center',
  },
  'soldier-boy-desi-hood-2': {
    bg: 'linear-gradient(160deg, #1b130e 0%, #120b09 55%, #24100b 100%)',
    accent: '#e29d48',
    shadow: 'rgba(142, 27, 22, 0.45)',
    tilt: '-1.2deg',
    titleStyle: 'mixed',
    note: 'featured cut · 16:9',
    tape: 'left-right',
  },
  'nakshatra-flawless-2': {
    bg: 'linear-gradient(160deg, #1c131f 0%, #0e0a10 58%, #26141a 100%)',
    accent: '#d97e6a',
    shadow: 'rgba(142, 27, 22, 0.38)',
    tilt: '2deg',
    titleStyle: 'serif',
    note: 'vertical reel · 9:16',
    tape: 'left-right',
  },
  'winter-soldier': {
    bg: 'linear-gradient(160deg, #171b18 0%, #0d0e0d 60%, #1c1914 100%)',
    accent: '#a9b59d',
    shadow: 'rgba(120, 130, 108, 0.36)',
    tilt: '-2deg',
    titleStyle: 'condensed',
    note: 'capcut edit · 1:1',
    tape: 'center',
  },
  'eminence-in-shadow': {
    bg: 'linear-gradient(160deg, #121716 0%, #090b0b 60%, #1a1216 100%)',
    accent: '#c25e35',
    shadow: 'rgba(142, 27, 22, 0.42)',
    tilt: '1.4deg',
    titleStyle: 'mixed',
    note: 'anime montage · 16:9',
    tape: 'left-right',
  },
  'sukuna-highest-in-the-room': {
    bg: 'linear-gradient(160deg, #271012 0%, #110809 58%, #1d0c0e 100%)',
    accent: '#d44c3d',
    shadow: 'rgba(142, 27, 22, 0.55)',
    tilt: '-1.4deg',
    titleStyle: 'condensed',
    note: 'anime velocity · 16:9',
    tape: 'left-right',
  },
  'mini-piyush-28-days-later': {
    bg: 'linear-gradient(160deg, #241d11 0%, #110e09 58%, #281611 100%)',
    accent: '#e0a938',
    shadow: 'rgba(217, 90, 27, 0.4)',
    tilt: '1.6deg',
    titleStyle: 'serif',
    note: 'movie cut · 16:9',
    tape: 'center',
  },
  'mug-edit': {
    bg: 'linear-gradient(160deg, #1f1713 0%, #0f0c0a 60%, #24130f 100%)',
    accent: '#d95a1b',
    shadow: 'rgba(217, 90, 27, 0.36)',
    tilt: '-1.8deg',
    titleStyle: 'mixed',
    note: 'short edit · 16:9',
    tape: 'left-right',
  },
};

function getThumb(video) {
  return video.thumbnail || (video.driveId ? getDriveThumbnailUrl(video.driveId, 900) : '');
}

/**
 * Individual Collage Movie Poster card for the full wall.
 */
function CollagePoster({ video, index, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const thumb = getThumb(video);
  const theme = POSTER_THEMES[video.id] || {
    bg: 'linear-gradient(160deg, #1c1411 0%, #0f0c0b 100%)',
    accent: '#d95a1b',
    shadow: 'rgba(142, 27, 22, 0.38)',
    tilt: index % 2 === 0 ? '-1.5deg' : '1.5deg',
    titleStyle: 'condensed',
    note: video.category.toLowerCase(),
    tape: 'left-right',
  };

  const parts = video.title.split(' — ');
  const mainTitle = parts[0];
  const subTitle = parts.slice(1).join(' — ');
  const ratioLabel = video.aspectRatio ? video.aspectRatio.replaceAll(' ', '') : '';

  return (
    <article
      className="mini-poster"
      style={{
        '--poster-bg': theme.bg,
        '--poster-accent': theme.accent,
        '--poster-shadow': theme.shadow,
        '--poster-tilt': theme.tilt,
      }}
      onClick={() => onSelect(video)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(video);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play ${video.title} with sound`}
    >
      {theme.tape === 'center' ? (
        <span className="tape tape--mini-center" aria-hidden="true" />
      ) : (
        <>
          <span className="tape tape--mini-tl" aria-hidden="true" />
          <span className="tape tape--mini-tr" aria-hidden="true" />
        </>
      )}

      <div className="mini-poster__top">
        <span>{video.category.toUpperCase()}</span>
        <span>#{String(index + 1).padStart(2, '0')} {ratioLabel && `· ${ratioLabel}`}</span>
      </div>

      <div className="mini-poster__media">
        {!imgFailed && thumb ? (
          <img
            src={thumb}
            alt={video.title}
            loading="lazy"
            className="mini-poster__img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="mini-poster__fallback">
            <span>{video.category}</span>
          </div>
        )}
        <span className="mini-poster__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
          </svg>
        </span>
      </div>

      <div className="mini-poster__body">
        <h3 className={`mini-poster__title mini-poster__title--${theme.titleStyle}`}>
          {mainTitle}
          {subTitle && <span>{subTitle}</span>}
        </h3>
        <div className="mini-poster__meta">
          <span className="hand-note">{theme.note}</span>
          <span className="mini-poster__cta">PLAY →</span>
        </div>
      </div>
    </article>
  );
}

/**
 * Complete Living Cinema Poster Collage Portfolio.
 * Preserves the approved Hero & Soldier Boy #01 Poster design intact.
 */
export default function App() {
  const [heroMuted, setHeroMuted] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [posterInView, setPosterInView] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const heroVideoRef = useRef(null);
  const posterRef = useRef(null);
  const posterVideoRef = useRef(null);
  const scrollWrapRef = useRef(null);

  const showcasePoster = useMemo(
    () =>
      VIDEOS.find((v) => v.id === 'soldier-boy-desi-hood-2') ||
      VIDEOS.find((v) => v.featured) ||
      VIDEOS[0],
    []
  );

  const availableCategories = useMemo(
    () => CATEGORIES.filter((cat) => VIDEOS.some((v) => v.category === cat)),
    []
  );

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return VIDEOS;
    return VIDEOS.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  // Play the approved featured poster preview ONLY while scrolled into view
  useEffect(() => {
    const el = posterRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setPosterInView(entry.isIntersecting),
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const v = posterVideoRef.current;
    if (!v) return;
    if (posterInView && !selectedVideo) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [posterInView, selectedVideo]);

  // Pause hero video when popup player opens so sound never overlaps
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (selectedVideo) {
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, [selectedVideo]);

  // Subtle GPU-friendly parallax depth shift on scroll for approved poster
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const el = scrollWrapRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const progress = Math.max(-1, Math.min(1, rect.top / window.innerHeight));
          el.style.setProperty('--depth-y', `${progress * 26}px`);
          el.style.setProperty('--depth-rot', `${-1.8 + progress * 1.4}deg`);
        }
        rafId = null;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleHeroSound = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    const nextMuted = !heroMuted;
    v.muted = nextMuted;
    v.play().catch(() => {});
    setHeroMuted(nextMuted);
  };

  const hasWhatsApp = Boolean(SITE_CONFIG.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        SITE_CONFIG.contact.whatsappPrefillMessage
      )}`
    : null;

  return (
    <div className="collage-page">
      {/* Lightweight analog paper grain */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Top Studio Menu (Work, About, Contact) */}
      <header className="studio-bar">
        <a href="#top" className="studio-bar__name">
          {SITE_CONFIG.handle.toUpperCase()}
        </a>
        <nav className="studio-bar__nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="studio-bar__accent">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        {/* APPROVED HERO: Full-screen live showreel framed by torn paper edges */}
        <section className="poster-hero">
          <div className="poster-hero__frame">
            <TornEdge position="top" fill="#0D0B0A" />

            <video
              ref={heroVideoRef}
              src={SITE_CONFIG.heroShowreelUrl || './showreel.mp4'}
              autoPlay
              muted={heroMuted}
              loop
              playsInline
              className="poster-hero__video"
            />
            <div className="poster-hero__tint" aria-hidden="true" />

            <span className="tape tape--tl" aria-hidden="true" />
            <span className="tape tape--tr" aria-hidden="true" />

            <TornEdge position="bottom" fill="#0D0B0A" />
          </div>

          <div className="poster-hero__overlay">
            <span className="hand-note poster-hero__note">
              cut by hand · anime &amp; movie reels
            </span>

            <h1 className="poster-hero__title">
              MANAS
              <span>KUMAR</span>
            </h1>

            <svg
              className="scribble-underline"
              viewBox="0 0 360 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 15 C 88 4, 210 20, 354 8"
                stroke="#D95A1B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M34 19 C 130 10, 236 22, 330 13"
                stroke="#8E1B16"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="poster-hero__actions">
              <button
                type="button"
                className="poster-btn poster-btn--orange"
                onClick={toggleHeroSound}
              >
                {heroMuted ? 'Tap for sound' : 'Mute reel'}
              </button>
              <a href="#work" className="poster-btn poster-btn--cream">
                See posters ↓
              </a>
            </div>
          </div>
        </section>

        {/* APPROVED FEATURED POSTER #01 (Soldier Boy — Desi Hood 2.0) */}
        <section id="featured-poster" className="wall-stage">
          <div className="wall-stage__head">
            <span className="hand-note hand-note--accent">pinned #01</span>
            <h2 className="wall-stage__title">On the wall</h2>
          </div>

          <div className="wall-film-strip" aria-hidden="true">
            <div className="wall-film-strip__holes" />
            <div className="wall-film-strip__cells">
              <img src="./thumbs/aayush-pursuit.jpg" alt="" loading="lazy" />
              <img src="./thumbs/homelander-2.jpg" alt="" loading="lazy" />
              <img src="./thumbs/soldier-boy-2.jpg" alt="" loading="lazy" />
              <img src="./thumbs/winter-soldier.jpg" alt="" loading="lazy" />
            </div>
            <div className="wall-film-strip__holes" />
          </div>

          <div ref={scrollWrapRef} className="poster-depth-wrap">
            <article
              ref={posterRef}
              className="movie-poster"
              onClick={() => setSelectedVideo(showcasePoster)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedVideo(showcasePoster);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Play ${showcasePoster.title} with sound`}
            >
              <span className="tape tape--poster-tl" aria-hidden="true" />
              <span className="tape tape--poster-tr" aria-hidden="true" />

              <div className="poster-callout" aria-hidden="true">
                <span className="hand-note">tap to watch!</span>
                <svg viewBox="0 0 80 42" fill="none" width="64" height="34">
                  <path
                    d="M6 10 C 32 4, 54 14, 68 34 M68 34 L55 31 M68 34 L67 20"
                    stroke="#D95A1B"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="movie-poster__top">
                <span className="movie-poster__tag">FEATURE PRESENTATION</span>
                <span className="movie-poster__num">REEL 03 · 16:9</span>
              </div>

              <div className="movie-poster__screen">
                <video
                  ref={posterVideoRef}
                  src="./showreel.mp4"
                  poster={showcasePoster.thumbnail}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="movie-poster__video"
                />
                <span className="movie-poster__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </span>
              </div>

              <div className="movie-poster__footer">
                <h3 className="movie-poster__title">
                  Soldier Boy
                  <span>Desi Hood 2.0</span>
                </h3>
                <div className="movie-poster__meta">
                  <span className="hand-note">cut in capcut · velocity montage</span>
                  <span className="movie-poster__cta">PLAY WITH SOUND →</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* FULL POSTER WALL (Every edit + Category Filters) */}
        <section id="work" className="poster-archive">
          <div className="poster-archive__head">
            <div>
              <span className="hand-note hand-note--accent">all cuts · {VIDEOS.length} posters</span>
              <h2 className="wall-stage__title">The archive</h2>
            </div>

            {availableCategories.length > 0 && (
              <div className="collage-filters" role="tablist" aria-label="Filter posters by category">
                {['All', ...availableCategories].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`collage-filter ${activeCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="poster-wall-grid">
            {filteredVideos.map((video, idx) => (
              <CollagePoster
                key={video.id}
                video={video}
                index={idx}
                onSelect={setSelectedVideo}
              />
            ))}
          </div>
        </section>

        {/* COMPACT ARTISTIC ABOUT + SKILLS + SERVICES */}
        <section id="about" className="studio-sheet">
          <div className="studio-sheet__card">
            <span className="tape tape--sheet-tl" aria-hidden="true" />
            <span className="tape tape--sheet-tr" aria-hidden="true" />

            <div className="studio-sheet__photo-col">
              <div className="studio-polaroid">
                <img
                  src={SITE_CONFIG.photoUrl}
                  alt={SITE_CONFIG.name}
                  className="studio-polaroid__img"
                  loading="lazy"
                />
                <span className="hand-note studio-polaroid__cap">
                  {SITE_CONFIG.name} · {SITE_CONFIG.location}
                </span>
              </div>
            </div>

            <div className="studio-sheet__info">
              <span className="hand-note hand-note--accent">behind the cuts</span>
              <h2 className="studio-sheet__title">About &amp; Craft</h2>
              <p className="studio-sheet__bio">{SITE_CONFIG.aboutBio}</p>

              <div className="studio-sheet__row">
                <h3>Skills &amp; Tools</h3>
                <div className="stamp-row">
                  {SKILLS_AND_TOOLS.map((item) => (
                    <span key={item.title} className="stamp">
                      {item.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="studio-sheet__row">
                <h3>Services</h3>
                <div className="sheet-services">
                  {SERVICES.map((service, i) => (
                    <div key={service.title} className="sheet-service">
                      <span>0{i + 1}</span>
                      <strong>{service.title}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="poster-contact">
          <div className="poster-contact__inner">
            <span className="hand-note hand-note--accent">roll credits</span>
            <h2 className="poster-contact__title">
              Let&apos;s cut
              <span>something loud.</span>
            </h2>
            <p className="poster-contact__sub">
              Reach out for anime montages, movie edits, or velocity edits.
            </p>

            <div className="poster-contact__actions">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="poster-btn poster-btn--orange poster-btn--lg"
              >
                Email
              </a>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="poster-btn poster-btn--cream poster-btn--lg"
              >
                Instagram
              </a>

              {hasWhatsApp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="poster-btn poster-btn--red poster-btn--lg"
                >
                  WhatsApp
                </a>
              )}
            </div>

            <div className="poster-contact__details">
              <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                {SITE_CONFIG.contact.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{SITE_CONFIG.contact.instagramHandle}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Floating "Hire me" Button */}
      <a
        href={hasWhatsApp ? whatsappUrl : '#contact'}
        target={hasWhatsApp ? '_blank' : undefined}
        rel={hasWhatsApp ? 'noopener noreferrer' : undefined}
        className="hire-sticker"
        aria-label={hasWhatsApp ? 'Hire me on WhatsApp' : 'Hire me — Contact'}
      >
        <span>Hire me</span>
      </a>

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
