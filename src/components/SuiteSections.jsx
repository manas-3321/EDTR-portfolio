import { SERVICES, SITE_CONFIG, SKILLS_AND_TOOLS } from '../data/portfolioData';

/**
 * Editing-suite styled About, Skills, Services, and Film-Credits Contact sections.
 */
export default function SuiteSections() {
  const hasWhatsApp = Boolean(SITE_CONFIG.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        SITE_CONFIG.contact.whatsappPrefillMessage
      )}`
    : null;

  return (
    <>
      {/* Cut divider */}
      <div className="glitch-cut" aria-hidden="true" />

      {/* V4: ABOUT */}
      <section id="about" className="suite-section about-suite">
        <div className="suite-section-head">
          <span className="suite-kicker">V4 / EDITOR PROFILE</span>
          <h2 className="suite-heading">ABOUT</h2>
        </div>

        <div className="about-suite__grid">
          <div className="about-suite__monitor">
            <img
              src={SITE_CONFIG.photoUrl}
              alt={SITE_CONFIG.name}
              className="about-suite__photo"
              loading="lazy"
            />
            <span className="about-suite__label">CAM A · {SITE_CONFIG.handle.toUpperCase()}</span>
            <span className="crop-mark crop-mark--tl" aria-hidden="true" />
            <span className="crop-mark crop-mark--tr" aria-hidden="true" />
            <span className="crop-mark crop-mark--bl" aria-hidden="true" />
            <span className="crop-mark crop-mark--br" aria-hidden="true" />
          </div>

          <div className="about-suite__copy">
            <h3 className="about-suite__name">{SITE_CONFIG.name}</h3>
            <p className="about-suite__bio">{SITE_CONFIG.aboutBio}</p>
            <div className="about-suite__meta">
              <div className="meta-row">
                <span className="meta-row__key">ROLE</span>
                <span className="meta-row__val">{SITE_CONFIG.role}</span>
              </div>
              <div className="meta-row">
                <span className="meta-row__key">BASE</span>
                <span className="meta-row__val">{SITE_CONFIG.location}</span>
              </div>
              <div className="meta-row">
                <span className="meta-row__key">HANDLE</span>
                <span className="meta-row__val">@{SITE_CONFIG.handle}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* V5: SKILLS & TOOLS */}
      <section id="skills" className="suite-section skills-suite">
        <div className="suite-section-head">
          <span className="suite-kicker">V5 / TRACK STACK</span>
          <h2 className="suite-heading">SKILLS &amp; TOOLS</h2>
        </div>

        <div className="track-list">
          {SKILLS_AND_TOOLS.map((item, idx) => (
            <div key={item.title} className="track-row">
              <span className="track-row__code">T{idx + 1}</span>
              <div className="track-row__main">
                <h3 className="track-row__title">{item.title}</h3>
                <p className="track-row__detail">{item.detail}</p>
              </div>
              <span className="suite-chip suite-chip--accent">{item.tag.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </section>

      {/* V6: SERVICES */}
      <section id="services" className="suite-section services-suite">
        <div className="suite-section-head">
          <span className="suite-kicker">V6 / DELIVERABLES</span>
          <h2 className="suite-heading">SERVICES</h2>
        </div>

        <div className="services-strip">
          {SERVICES.map((service, idx) => (
            <div key={service.title} className="service-block">
              <span className="service-block__num">0{idx + 1}</span>
              <h3 className="service-block__title">{service.title}</h3>
              <p className="service-block__detail">{service.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cut divider */}
      <div className="glitch-cut" aria-hidden="true" />

      {/* A1: FILM-CREDITS CONTACT */}
      <footer id="contact" className="credits-section">
        <div className="credits-inner">
          <span className="suite-kicker">A1 / END CREDITS</span>
          <h2 className="credits-title">
            LET&apos;S CUT
            <span>SOMETHING SHARP</span>
          </h2>
          <p className="credits-sub">
            Reach out to collaborate on anime edits, movie montages, or velocity cuts.
          </p>

          <div className="credits-buttons">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="credit-btn credit-btn--primary"
            >
              <span>EMAIL</span>
              <small>{SITE_CONFIG.contact.email}</small>
            </a>

            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credit-btn"
            >
              <span>INSTAGRAM</span>
              <small>@{SITE_CONFIG.contact.instagramHandle}</small>
            </a>

            {hasWhatsApp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="credit-btn"
              >
                <span>WHATSAPP</span>
                <small>Start chat ↗</small>
              </a>
            ) : (
              <button
                type="button"
                className="credit-btn credit-btn--placeholder"
                disabled
                title={SITE_CONFIG.contact.whatsappPlaceholderText}
              >
                <span>WHATSAPP</span>
                <small>Add number in portfolioData.js</small>
              </button>
            )}
          </div>

          <div className="credits-roll">
            <div className="credits-roll__row">
              <span>EDITED BY</span>
              <strong>{SITE_CONFIG.name.toUpperCase()}</strong>
            </div>
            <div className="credits-roll__row">
              <span>LOCATION</span>
              <strong>{SITE_CONFIG.location.toUpperCase()}</strong>
            </div>
            <div className="credits-roll__row">
              <span>HANDLE</span>
              <strong>@{SITE_CONFIG.handle.toUpperCase()}</strong>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
