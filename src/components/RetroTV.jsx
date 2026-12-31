import { useRef } from 'react';
import { getDrivePreviewUrl, getDriveThumbnailUrl } from '../data/portfolioData';

/**
 * Retro CRT Television in a dark room.
 * - Dynamic ambient glow behind the TV matches the active channel.
 * - Static burst + green phosphor OSD when changing channels.
 * - Power on/off CRT collapse animation.
 * - Swipe left/right on the screen (phones) to change channels.
 * - Preserves exact aspect ratio inside the tube (zero crop/stretch).
 */
export default function RetroTV({
  channel,
  channelNumber,
  isPoweredOn,
  isStatic,
  isPlaying,
  isMuted,
  showOsd,
  onPlayToggle,
  onPrevChannel,
  onNextChannel,
  onPowerToggle,
}) {
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    if (!e.touches || !e.touches.length) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !e.changedTouches || !e.changedTouches.length) {
      return;
    }
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) onNextChannel();
    else onPrevChannel();
  };

  const thumbSrc =
    channel.thumbnail ||
    (channel.driveId ? getDriveThumbnailUrl(channel.driveId, 1200) : '');
  const isDirectVideo = Boolean(channel.videoUrl);
  const ratioLabel = channel.aspectRatio ? channel.aspectRatio.replaceAll(' ', '') : '';
  const chLabel = `CH ${String(channelNumber).padStart(2, '0')}`;
  const driveLink = channel.driveId
    ? `https://drive.google.com/file/d/${channel.driveId}/view`
    : '';

  return (
    <div className={`crt-stage ${isPoweredOn ? 'is-on' : 'is-off'}`}>
      {/* Dynamic dark-room ambient glow matching active channel */}
      <div className="crt-ambient" aria-hidden="true">
        {isPoweredOn && thumbSrc && (
          <img src={thumbSrc} alt="" className="crt-ambient__img" />
        )}
      </div>

      {/* Physical CRT Cabinet */}
      <div className="crt-cabinet">
        <div
          className="crt-bezel"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="crt-screen">
            {/* Tube content (collapses to a line when powered off) */}
            <div className="crt-tube">
              {!isPoweredOn ? (
                <div className="crt-off-screen">
                  <button
                    type="button"
                    className="crt-power-prompt"
                    onClick={onPowerToggle}
                  >
                    PRESS POWER
                  </button>
                </div>
              ) : isPlaying ? (
                isDirectVideo ? (
                  <video
                    key={channel.id}
                    src={channel.videoUrl}
                    controls
                    autoPlay
                    muted={isMuted}
                    playsInline
                    className="crt-video"
                  />
                ) : (
                  <iframe
                    key={channel.id}
                    src={getDrivePreviewUrl(channel.driveId)}
                    title={channel.title}
                    className="crt-iframe"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                )
              ) : (
                <button
                  type="button"
                  className="crt-poster-btn"
                  onClick={onPlayToggle}
                  aria-label={`Play ${chLabel}: ${channel.title}`}
                >
                  {thumbSrc && (
                    <>
                      <img
                        src={thumbSrc}
                        alt=""
                        className="crt-poster__blur"
                        aria-hidden="true"
                      />
                      <img
                        src={thumbSrc}
                        alt={channel.title}
                        className="crt-poster__img"
                      />
                    </>
                  )}
                  <span className="crt-play-pill">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                    <span>WATCH {chLabel}</span>
                  </span>
                </button>
              )}

              {/* Short burst of CRT static when switching channels */}
              {isPoweredOn && isStatic && (
                <div className="crt-static" aria-hidden="true">
                  <div className="crt-static__snow" />
                  <div className="crt-static__band" />
                </div>
              )}

              {/* On-Screen Display (Channel number + Title + Mute state) */}
              {isPoweredOn && showOsd && (
                <div className="crt-osd" aria-live="polite">
                  <div className="crt-osd__top">
                    <span className="crt-osd__ch">{chLabel}</span>
                    <span className="crt-osd__vol">
                      {isMuted ? 'MUTE' : 'STEREO'}
                    </span>
                  </div>
                  <div className="crt-osd__title">{channel.title}</div>
                  <div className="crt-osd__sub">
                    {channel.category.toUpperCase()}
                    {ratioLabel ? ` · ${ratioLabel}` : ''}
                  </div>
                </div>
              )}
            </div>

            {/* Subtle glass sheen & faint scanlines */}
            <div className="crt-scanlines" aria-hidden="true" />
            <div className="crt-glass" aria-hidden="true" />
          </div>
        </div>

        {/* Lower cabinet chin strip */}
        <div className="crt-chin">
          <div className="crt-chin__brand">
            <span className={`crt-led ${isPoweredOn ? 'is-on' : ''}`} aria-hidden="true" />
            <span>MANAS-TV</span>
          </div>

          <div className="crt-chin__meta">
            <span className="crt-chin__now">
              {isPoweredOn ? `${chLabel} · ${channel.title}` : 'STANDBY'}
            </span>
            {isPoweredOn && driveLink && !isDirectVideo && (
              <a
                href={driveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="crt-chin__drive"
                title="Open video in Google Drive"
              >
                Drive ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Subtle caption below cabinet */}
      <p className="crt-caption">
        {isPoweredOn ? channel.description : 'TV is off — tap PWR on the remote to turn it on.'}
      </p>
    </div>
  );
}
