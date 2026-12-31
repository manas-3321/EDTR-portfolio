import { getDriveThumbnailUrl } from '../data/portfolioData';

/**
 * Displays a single video edit card.
 * - Uses object-fit: contain over a blurred ambient backdrop so 16:9, 9:16,
 *   4:3, and 1:1 thumbnails NEVER crop or stretch while keeping cards aligned.
 * - Never mounts a video player or iframe until clicked (lazy loading).
 */
export default function VideoCard({ video, onSelect, featured = false }) {
  const thumbSrc =
    video.thumbnail || (video.driveId ? getDriveThumbnailUrl(video.driveId, featured ? 1200 : 800) : '');

  const ratioLabel = video.aspectRatio ? video.aspectRatio.replaceAll(' ', '') : '';

  return (
    <article
      className={`video-card ${featured ? 'video-card--featured' : ''}`}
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
      <div className="video-card__media">
        {thumbSrc ? (
          <>
            {/* Ambient blurred layer fills frame cleanly without cropping the actual edit */}
            <img
              src={thumbSrc}
              alt=""
              className="video-card__backdrop"
              loading="lazy"
              aria-hidden="true"
            />
            <img
              src={thumbSrc}
              alt={video.title}
              className="video-card__thumb"
              loading="lazy"
            />
          </>
        ) : (
          <div className="video-card__placeholder">No Thumbnail</div>
        )}

        <div className="video-card__overlay">
          <span className="video-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </div>

        <span className="video-card__badge">{video.category}</span>
        {ratioLabel && <span className="video-card__ratio">{ratioLabel}</span>}
      </div>

      <div className="video-card__body">
        <div className="video-card__head">
          <h3 className="video-card__title">{video.title}</h3>
          {featured && <span className="video-card__featured-tag">Featured</span>}
        </div>
        <p className="video-card__desc">{video.description}</p>
      </div>
    </article>
  );
}
