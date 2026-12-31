/**
 * Tactile on-screen TV Remote Control.
 * Sits comfortably under the thumb on phones, and beside the TV on desktop.
 */
export default function RemoteControl({
  channels,
  activeIndex,
  isPoweredOn,
  isMuted,
  isPlaying,
  onPowerToggle,
  onMuteToggle,
  onPlayToggle,
  onPrev,
  onNext,
  onSelectChannel,
}) {
  return (
    <aside className="remote" aria-label="TV remote control">
      <div className="remote__top-row">
        <button
          type="button"
          className={`rm-btn rm-btn--power ${isPoweredOn ? 'is-on' : ''}`}
          onClick={onPowerToggle}
          aria-pressed={isPoweredOn}
          title="Power (P)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="18" height="18" aria-hidden="true">
            <path strokeLinecap="round" d="M12 3v8" />
            <path strokeLinecap="round" d="M6.8 6.8a8 8 0 1 0 10.4 0" />
          </svg>
          <span>PWR</span>
        </button>

        <span className="remote__label">RC-01</span>

        <button
          type="button"
          className={`rm-btn rm-btn--mute ${isMuted ? 'is-muted' : ''}`}
          onClick={onMuteToggle}
          disabled={!isPoweredOn}
          aria-pressed={isMuted}
          title="Volume / Mute (M)"
        >
          {isMuted ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path strokeLinecap="round" d="m22 9-6 6M16 9l6 6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path strokeLinecap="round" d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path strokeLinecap="round" d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          )}
          <span>{isMuted ? 'UNMUTE' : 'MUTE'}</span>
        </button>
      </div>

      {/* Direct Channel Buttons (01, 02, 03) */}
      <div className="remote__digits" role="group" aria-label="Select channel">
        {channels.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={`rm-digit ${isPoweredOn && activeIndex === idx ? 'is-active' : ''}`}
            onClick={() => onSelectChannel(idx)}
            disabled={!isPoweredOn}
            title={ch.title}
          >
            {String(idx + 1).padStart(2, '0')}
          </button>
        ))}
      </div>

      {/* Channel Rocker + Play/Pause */}
      <div className="remote__rocker-row">
        <button
          type="button"
          className="rm-btn rm-btn--nav"
          onClick={onPrev}
          disabled={!isPoweredOn}
          aria-label="Previous channel"
        >
          <span>CH −</span>
        </button>

        <button
          type="button"
          className={`rm-btn rm-btn--play ${isPlaying && isPoweredOn ? 'is-playing' : ''}`}
          onClick={onPlayToggle}
          disabled={!isPoweredOn}
          aria-label={isPlaying ? 'Stop video preview' : 'Play video'}
        >
          <span>{isPlaying ? '■ STOP' : '▶ PLAY'}</span>
        </button>

        <button
          type="button"
          className="rm-btn rm-btn--nav"
          onClick={onNext}
          disabled={!isPoweredOn}
          aria-label="Next channel"
        >
          <span>CH +</span>
        </button>
      </div>

      <p className="remote__hint">Swipe TV · Arrows · Keys 1–3</p>
    </aside>
  );
}
