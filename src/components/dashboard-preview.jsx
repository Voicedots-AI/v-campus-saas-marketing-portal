import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Logo bounds are measured in pixels on each original screenshot.
const screens = [
  { slug: 'ai-interview-panel', title: 'AI Interview Panel', width: 1600, height: 900, logos: [[27, 13, 225, 52]] },
  { slug: 'staff-portal', title: 'Staff Portal', width: 1280, height: 707, logos: [[15, 0, 151, 33]] },
  { slug: 'assessment-intelligence-detail', title: 'Assessment Intelligence Detail', width: 1168, height: 784, logos: [[9, 10, 177, 49]] },
  { slug: 'assessment-intelligence-roster', title: 'Assessment Intelligence Roster', width: 1280, height: 840, logos: [[15, 0, 199, 62]] },
  {
    slug: 'ai-coaching-journey', title: 'AI Coaching Journey', width: 1277, height: 856,
    logos: [
      [8, 35, 77, 25], [438, 35, 77, 25], [866, 35, 77, 25],
      [8, 327, 77, 25], [438, 327, 77, 25], [866, 327, 77, 25],
      [8, 657, 77, 25], [438, 657, 77, 25], [866, 657, 77, 25],
    ],
  },
  { slug: 'ats-fit-assessment', title: 'ATS Fit Assessment', width: 1586, height: 992, logos: [[15, 12, 170, 45]] },
  { slug: 'candidate-assessment-scorecard', title: 'Candidate Assessment Scorecard', width: 1058, height: 1280, logos: [] },
  { slug: 'student-assessment-intelligence', title: 'Student Assessment Intelligence', width: 1280, height: 795, logos: [[10, 3, 190, 52]] },
];

export function DashboardPreview() {
  const preview = useRef(null);
  const inView = useInView(preview, { amount: .3 });
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !paused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setSelected(current => (current + 1) % screens.length);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [selected, playing]);
  const { slug, title, width, height, logos } = screens[selected];
  const imagePath = `/images/dashboard-previews/${slug}.png`;

  function changeScreen(direction) {
    setSelected(current => (current + direction + screens.length) % screens.length);
  }

  return (
    <figure ref={preview} className="hero-dashboard-space" aria-label="V Campus dashboard previews">
      <div className="dashboard-preview-slide">
        <button className="dashboard-preview-arrow dashboard-preview-previous" type="button" aria-label="Previous dashboard preview" onClick={() => changeScreen(-1)}>‹</button>
        <a className="dashboard-preview-image-link" href={imagePath} target="_blank" rel="noopener">
          {logos.length === 0 && <span className="dashboard-preview-logo dashboard-preview-frame-logo" aria-hidden="true" />}
          <span className="dashboard-preview-artwork" style={{ width: `${Math.min(100, 100 * (width / height) / (16 / 10))}%` }}>
            <img src={imagePath} width={width} height={height} fetchpriority={selected === 0 ? "high" : "auto"} alt={`${title} screenshot. Open the original full-size image in a new tab.`} />
            {logos.map(([left, top, logoWidth, logoHeight]) => (
              <span key={`${left}-${top}`} className="dashboard-preview-logo" aria-hidden="true" style={{
                left: `${100 * left / width}%`,
                top: `${100 * top / height}%`,
                width: `${100 * logoWidth / width}%`,
                height: `${100 * logoHeight / height}%`,
              }} />
            ))}
          </span>
        </a>
        <button className="dashboard-preview-arrow dashboard-preview-next" type="button" aria-label="Next dashboard preview" onClick={() => changeScreen(1)}>›</button>
        {!reducedMotion && (
          <button className="dashboard-preview-playback" type="button" aria-label={paused ? 'Play dashboard slideshow' : 'Pause dashboard slideshow'} onClick={() => setPaused(current => !current)}>
            <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
          </button>
        )}
      </div>
      <span className="sr-only" aria-live={playing ? 'off' : 'polite'}>{title}, preview {selected + 1} of {screens.length}</span>
    </figure>
  );
}
