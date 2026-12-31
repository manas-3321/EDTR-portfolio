import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  SERVICES,
  SITE_CONFIG,
  SKILLS_AND_TOOLS,
  VIDEOS,
  getDriveThumbnailUrl,
} from './data/portfolioData';
import VideoModal from './components/VideoModal';

function getThumb(video, width = 1000) {
  return video.thumbnail || (video.driveId ? getDriveThumbnailUrl(video.driveId, width) : '');
}

function PlayIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const featuredVideos = useMemo(
    () => VIDEOS.filter((v) => v.featured).slice(0, 3),
    []
  );

  // Pick a widescreen featured edit for the Hero showreel preview
  const heroReel = useMemo(
    () =>
      featuredVideos.find((v) => v.aspectRatio === '16 / 9') ||
      featuredVideos[0] ||
      VIDEOS[0],
    [featuredVideos]
  );

  const availableCategories = useMemo(
    () => CATEGORIES.filter((cat) => VIDEOS.some((v) => v.category === cat)),
    []
  );

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return VIDEOS;
    return VIDEOS.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  const hasWhatsApp = Boolean(SITE_CONFIG.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        SITE_CONFIG.contact.whatsappPrefillMessage
      )}`
    : null;

  return (
    <div className="page">
      {/* Simple Top Menu */}
      <header className="header">
        <div className="container header__inner">
          <a href="#top" className="brand">
            {SITE_CONFIG.name}
          </a>

          <nav className="nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact" className="nav__contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">{SITE_CONFIG.role}</p>
              <h1 className="hero__title">{SITE_CONFIG.name}</h1>
              <p className="hero__tagline">{SITE_CONFIG.tagline}</p>

              <div className="hero__actions">
                <a href="#work" className="btn btn--primary">
                  View work
                </a>
                <a href="#contact" className="btn btn--secondary">
                  Get in touch
                </a>
              </div>
            </div>

            {heroReel && (
              <div className="hero__reel-wrap">
                {SITE_CONFIG.heroShowreelUrl ? (
                  <div className="reel-card reel-card--video">
                    <video
                      src={SITE_CONFIG.heroShowreelUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      className="reel-card__video"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="reel-card"
                    onClick={() => setSelectedVideo(heroReel)}
                    aria-label={`Play showreel: ${heroReel.title}`}
                  >
                    <img
                      src={getThumb(heroReel, 1200)}
                      alt={heroReel.title}
                      className="reel-card__img"
                    />
                    <span className="reel-card__overlay">
                      <span className="play-btn">
                        <PlayIcon size={22} />
                      </span>
                    </span>
                    <span className="reel-card__meta">
                      <span>Featured reel</span>
                      <strong>{heroReel.title}</strong>
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Best Edits */}
        <section id="work" className="section">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Selected edits</p>
              <h2 className="section__title">Best edits</h2>
            </div>

            <div className="featured-grid">
              {featuredVideos.map((video) => (
                <article
                  key={video.id}
                  className="video-card video-card--large"
                  onClick={() => setSelectedVideo(video)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedVideo(video);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Play ${video.title}`}
                >
                  <div className="video-card__media">
                    <img
                      src={getThumb(video, 1200)}
                      alt=""
                      className="video-card__blur"
                      aria-hidden="true"
                      loading="lazy"
                    />
                    <img
                      src={getThumb(video, 1200)}
                      alt={video.title}
                      className="video-card__img"
                      loading="lazy"
                    />
                    <span className="video-card__overlay">
                      <span className="play-btn">
                        <PlayIcon size={20} />
                      </span>
                    </span>
                  </div>

                  <div className="video-card__body">
                    <span className="video-card__cat">{video.category}</span>
                    <h3 className="video-card__title">{video.title}</h3>
                    <p className="video-card__desc">{video.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* All Work */}
        <section id="all-work" className="section section--tinted">
          <div className="container">
            <div className="section__head section__head--row">
              <div>
                <p className="eyebrow">Archive</p>
                <h2 className="section__title">All work</h2>
              </div>

              {availableCategories.length > 0 && (
                <div className="filters" role="tablist" aria-label="Filter edits by category">
                  {['All', ...availableCategories].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="work-grid">
              {filteredVideos.map((video) => (
                <article
                  key={video.id}
                  className="video-card"
                  onClick={() => setSelectedVideo(video)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedVideo(video);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Play ${video.title}`}
                >
                  <div className="video-card__media">
                    <img
                      src={getThumb(video, 900)}
                      alt=""
                      className="video-card__blur"
                      aria-hidden="true"
                      loading="lazy"
                    />
                    <img
                      src={getThumb(video, 900)}
                      alt={video.title}
                      className="video-card__img"
                      loading="lazy"
                    />
                    <span className="video-card__overlay">
                      <span className="play-btn play-btn--sm">
                        <PlayIcon size={18} />
                      </span>
                    </span>
                  </div>

                  <div className="video-card__body">
                    <span className="video-card__cat">{video.category}</span>
                    <h3 className="video-card__title">{video.title}</h3>
                    <p className="video-card__desc">{video.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container about-grid">
            <div className="about-photo-wrap">
              <img
                src={SITE_CONFIG.photoUrl}
                alt={SITE_CONFIG.name}
                className="about-photo"
                loading="lazy"
              />
            </div>

            <div className="about-copy">
              <p className="eyebrow">About</p>
              <h2 className="section__title">{SITE_CONFIG.name}</h2>
              <p className="about-bio">{SITE_CONFIG.aboutBio}</p>
              <p className="about-meta">
                {SITE_CONFIG.role} · {SITE_CONFIG.location} · @{SITE_CONFIG.handle}
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section section--compact">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Tools &amp; craft</p>
              <h2 className="section__title">Skills</h2>
            </div>

            <div className="three-grid">
              {SKILLS_AND_TOOLS.map((item) => (
                <div key={item.title} className="info-card">
                  <span className="info-card__label">{item.tag}</span>
                  <h3 className="info-card__title">{item.title}</h3>
                  <p className="info-card__text">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section section--tinted">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">What I offer</p>
              <h2 className="section__title">Services</h2>
            </div>

            <div className="three-grid">
              {SERVICES.map((service) => (
                <div key={service.title} className="info-card">
                  <h3 className="info-card__title">{service.title}</h3>
                  <p className="info-card__text">{service.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="container contact-panel">
            <p className="eyebrow">Contact</p>
            <h2 className="contact-title">Have a project in mind?</h2>
            <p className="contact-text">
              Send a message to discuss anime montages, movie edits, or velocity edits.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn btn--primary"
              >
                Email
              </a>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Instagram
              </a>

              {hasWhatsApp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  WhatsApp
                </a>
              )}
            </div>

            <div className="contact-details">
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="accent-link">
                {SITE_CONFIG.contact.email}
              </a>
              <span className="dot" aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link"
              >
                @{SITE_CONFIG.contact.instagramHandle}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>{SITE_CONFIG.name}</span>
          <span>{SITE_CONFIG.location}</span>
        </div>
      </footer>

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
