import { useRef, useState } from 'react';

/**
 * Drag-to-compare Before & After slider for real raw footage vs final edit.
 * Renders only when both real images are supplied in portfolioData.js.
 */
export default function BeforeAfterSlider({
  title,
  rawImage,
  finalImage,
  rawLabel = 'Raw',
  finalLabel = 'Final Edit',
}) {
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);
  const wrapRef = useRef(null);

  if (!rawImage || !finalImage) return null;

  const updateFromClientX = (clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Before &amp; After</p>
          <h2 className="section__title wipe-heading">{title}</h2>
        </div>

        <div
          ref={wrapRef}
          className="ba-slider"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          role="slider"
          aria-label="Compare raw footage with final edit"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4));
            if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4));
          }}
        >
          <img src={finalImage} alt={finalLabel} className="ba-slider__img" />
          <div className="ba-slider__raw" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={rawImage} alt={rawLabel} className="ba-slider__img" />
          </div>

          <span className="ba-slider__tag ba-slider__tag--left">{rawLabel}</span>
          <span className="ba-slider__tag ba-slider__tag--right">{finalLabel}</span>

          <div className="ba-slider__handle" style={{ left: `${pos}%` }} aria-hidden="true">
            <span className="ba-slider__knob">↔</span>
          </div>
        </div>
      </div>
    </section>
  );
}
