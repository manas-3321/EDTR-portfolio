import { useEffect, useRef } from 'react';
import { getDrivePreviewUrl } from '../data/portfolioData';

export default function VideoModal({ video, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!video) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (videoRef.current) videoRef.current.pause();
    };
  }, [video, onClose]);

  if (!video) return null;

  const isDirect = Boolean(video.videoUrl);
  const ratio = video.aspectRatio || '16 / 9';
  const [wStr, hStr] = ratio.split('/').map((s) => Number(s.trim()));
  const isVertical = Number.isFinite(wStr) && Number.isFinite(hStr) && hStr > wStr;
  const driveViewUrl = video.driveId
    ? `https://drive.google.com/file/d/${video.driveId}/view`
    : '';

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className={`modal-card ${isVertical ? 'modal-card--vertical' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <p className="modal-cat">{video.category}</p>
            <h3 className="modal-title">{video.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close video"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="modal-stage-wrap">
          <div className="modal-stage" style={{ aspectRatio: ratio }}>
            {isDirect ? (
              <video
                ref={videoRef}
                src={video.videoUrl}
                controls
                autoPlay
                playsInline
                className="modal-media"
              />
            ) : (
              <iframe
                src={getDrivePreviewUrl(video.driveId)}
                title={video.title}
                className="modal-media"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </div>

        <div className="modal-foot">
          <p className="modal-desc">{video.description}</p>
          {driveViewUrl && !isDirect && (
            <a
              href={driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-link"
            >
              Open in Drive ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
