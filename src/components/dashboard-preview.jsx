import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const screens = [
  { slug: 'ai-interview-panel', title: 'AI Interview Panel', width: 1600, height: 900 },
  { slug: 'staff-portal', title: 'Staff Portal', width: 1280, height: 707 },
  { slug: 'assessment-intelligence-detail', title: 'Assessment Intelligence Detail', width: 1168, height: 784 },
  { slug: 'assessment-intelligence-roster', title: 'Assessment Intelligence Roster', width: 1280, height: 840 },
  {
    slug: 'ai-coaching-journey', title: 'AI Coaching Journey', width: 1277, height: 856,
  },
  { slug: 'ats-fit-assessment', title: 'ATS Fit Assessment', width: 1586, height: 992 },
  { slug: 'candidate-assessment-scorecard', title: 'Candidate Assessment Scorecard', width: 1058, height: 1342 },
  { slug: 'student-assessment-intelligence', title: 'Student Assessment Intelligence', width: 1280, height: 795 },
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
  const { slug, title, width, height } = screens[selected];
  const imagePath = `/images/dashboard-previews/${slug}.png`;

  function changeScreen(direction) {
    setSelected(current => (current + direction + screens.length) % screens.length);
  }

  return (
    <figure ref={preview} className="hero-dashboard-space" aria-label="V Campus dashboard previews">
      <div className="dashboard-preview-slide">
        <button className="dashboard-preview-arrow dashboard-preview-previous" type="button" aria-label="Previous dashboard preview" onClick={() => changeScreen(-1)}>‹</button>
        <a className="dashboard-preview-image-link" href={imagePath} target="_blank" rel="noopener">
          <span className="dashboard-preview-artwork" style={{ width: `${Math.min(100, 100 * (width / height) / (16 / 10))}%` }}>
            <img src={imagePath} width={width} height={height} fetchpriority={selected === 0 ? "high" : "auto"} alt={`${title} screenshot. Open the full-size image in a new tab.`} />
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
