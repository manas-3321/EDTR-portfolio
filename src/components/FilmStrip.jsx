import { getDriveThumbnailUrl } from '../data/portfolioData';

/**
 * Smooth scrolling film strip of real frames from Manas's edits.
 * Uses CSS keyframes (GPU-composited translateX), pauses on hover,
 * and stops cleanly under prefers-reduced-motion.
 */
export default function FilmStrip({ videos }) {
  const frames = videos
    .map((v) => ({
      id: v.id,
      title: v.title,
      src: v.thumbnail || (v.driveId ? getDriveThumbnailUrl(v.driveId, 800) : ''),
    }))
    .filter((f) => f.src);

  if (frames.length === 0) return null;

  // Duplicate sequence once for a seamless infinite loop
  const track = [...frames, ...frames];

  return (
    <div className="film-strip" aria-label="Frames from featured edits">
      <div className="film-strip__sprockets" aria-hidden="true" />
      <div className="film-strip__viewport">
        <div className="film-strip__track">
          {track.map((frame, i) => (
            <figure key={`${frame.id}-${i}`} className="film-strip__frame">
              <img src={frame.src} alt={frame.title} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <div className="film-strip__sprockets" aria-hidden="true" />
    </div>
  );
}
