import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_CLIPS = [
  { id: 'hero', label: 'HERO', code: 'V1', flex: 1.3 },
  { id: 'best-edits', label: 'BEST EDITS', code: 'V2', flex: 1.45 },
  { id: 'all-work', label: 'ALL WORK', code: 'V3', flex: 1.25 },
  { id: 'about', label: 'ABOUT', code: 'V4', flex: 0.9 },
  { id: 'skills', label: 'SKILLS', code: 'V5', flex: 0.85 },
  { id: 'services', label: 'SERVICES', code: 'V6', flex: 0.9 },
  { id: 'contact', label: 'CREDITS', code: 'A1', flex: 1.0 },
];

const RULER_TICKS = Array.from({ length: 28 }, (_, i) => i);

/**
 * Signature Moment 3: Editing-suite Timeline Navigation Bar.
 * - Docked at the bottom for easy thumb navigation on phones.
 * - Playhead position & timecode scrub smoothly via GSAP ScrollTrigger.
 * - Clicking any clip jumps directly to that section.
 */
export default function TimelineNav() {
  const playheadRef = useRef(null);
  const progressRef = useRef(null);
  const [activeId, setActiveId] = useState('hero');
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    const formatTC = (progress) => {
      // Map full page scroll progress to a clean 60-second timeline @ 24fps
      const totalFrames = Math.round(progress * 60 * 24);
      const sec = Math.floor(totalFrames / 24);
      const min = Math.floor(sec / 60);
      const s = sec % 60;
      const fr = totalFrames % 24;
      return `00:${String(min).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(fr).padStart(2, '0')}`;
    };

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.12,
      onUpdate: (self) => {
        const pct = self.progress * 100;
        if (playheadRef.current) {
          playheadRef.current.style.left = `${pct}%`;
        }
        if (progressRef.current) {
          progressRef.current.style.width = `${pct}%`;
        }
        setTimecode(formatTC(self.progress));
      },
    });

    // Track which clip is currently in view
    const clipTriggers = TIMELINE_CLIPS.map((clip) => {
      const el = document.getElementById(clip.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveId(clip.id),
        onEnterBack: () => setActiveId(clip.id),
      });
    }).filter(Boolean);

    return () => {
      st.kill();
      clipTriggers.forEach((t) => t.kill());
    };
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="timeline-dock" aria-label="Portfolio timeline navigation">
      <div className="timeline-dock__top">
        <div className="timeline-dock__status">
          <span className="rec-dot" aria-hidden="true" />
          <span className="timeline-dock__tc">{timecode}</span>
        </div>
        <span className="timeline-dock__active">
          {TIMELINE_CLIPS.find((c) => c.id === activeId)?.label || 'HERO'}
        </span>
      </div>

      <div className="timeline-track">
        {/* Ruler ticks */}
        <div className="timeline-ruler" aria-hidden="true">
          {RULER_TICKS.map((tick) => (
            <span
              key={tick}
              className={`timeline-ruler__tick ${tick % 4 === 0 ? 'is-major' : ''}`}
            />
          ))}
        </div>

        {/* Scrolled fill */}
        <div ref={progressRef} className="timeline-progress" aria-hidden="true" />

        {/* Clips row */}
        <div className="timeline-clips">
          {TIMELINE_CLIPS.map((clip) => (
            <button
              key={clip.id}
              type="button"
              className={`timeline-clip ${activeId === clip.id ? 'is-active' : ''}`}
              style={{ flex: clip.flex }}
              onClick={() => jumpTo(clip.id)}
              title={`Jump to ${clip.label}`}
            >
              <span className="timeline-clip__code">{clip.code}</span>
              <span className="timeline-clip__label">{clip.label}</span>
            </button>
          ))}
        </div>

        {/* Moving electric violet playhead */}
        <div ref={playheadRef} className="timeline-playhead" aria-hidden="true">
          <span className="timeline-playhead__head" />
          <span className="timeline-playhead__line" />
        </div>
      </div>
    </nav>
  );
}
