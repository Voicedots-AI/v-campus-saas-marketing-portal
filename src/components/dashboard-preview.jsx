import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const screens = [
  { slug: 'ai-interview-panel', title: 'AI Interview Panel', width: 1600, height: 900 },
  { slug: 'placement-intelligence', title: 'PlacementAgent Placement Intelligence Dashboard', width: 1672, height: 941, concept: true },
  { slug: 'student-interest', title: 'PlacementAgent Student Interest & Participation', width: 1672, height: 941, concept: true },
  { slug: 'interview-participation', title: 'PlacementAgent Interview Participation Request', width: 1672, height: 941, concept: true },
  { slug: 'staff-portal', title: 'Staff Portal', width: 1280, height: 707 },
  { slug: 'assessment-intelligence-detail', title: 'Assessment Intelligence Detail', width: 1168, height: 784 },
  { slug: 'assessment-intelligence-roster', title: 'Assessment Intelligence Roster', width: 1280, height: 840 },
  {
    slug: 'ai-coaching-journey', title: 'AI Coaching Journey', width: 1277, height: 856,
  },
  { slug: 'ats-fit-assessment', title: 'ATS Fit Assessment', width: 1586, height: 992 },
  { slug: 'candidate-assessment-scorecard', title: 'Candidate Assessment Scorecard', width: 1058, height: 1342 },
  { slug: 'student-assessment-intelligence', title: 'Student Assessment Intelligence', width: 1280, height: 795 },
  { slug: 'ai-group-discussion', title: 'AI-Moderated Group Discussion', width: 1096, height: 708 },
  { slug: 'ai-interview-workspace', title: 'AI Interview Workspace', width: 1146, height: 640 },
];

export function DashboardPreview() {
  const preview = useRef(null);
  const inView = useInView(preview, { amount: .3 });
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const finished = selected === screens.length - 1;
  const playing = inView && !paused && !hovered && !finished && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setSelected(current => Math.min(current + 1, screens.length - 1));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [selected, playing]);
  const { slug, title, width, height, concept } = screens[selected];
  const imagePath = concept ? `/images/placement-agent/${slug}.webp` : `/images/dashboard-previews/${slug}.png`;

  function changeScreen(direction) {
    setPaused(true);
    setSelected(current => (current + direction + screens.length) % screens.length);
  }

  function togglePlayback() {
    if (finished) {
      setSelected(0);
      setPaused(false);
    } else {
      setPaused(current => !current);
    }
  }

  const playbackLabel = finished ? 'Replay dashboard slideshow' : paused ? 'Play dashboard slideshow' : 'Pause dashboard slideshow';

  return (
    <figure ref={preview} className="hero-dashboard-space" aria-label="V Campus dashboard previews">
      <div
        className="dashboard-preview-slide"
        onPointerEnter={event => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
      >
        <button className="dashboard-preview-arrow dashboard-preview-previous" type="button" aria-label="Previous dashboard preview" onClick={() => changeScreen(-1)}>‹</button>
        <div className="dashboard-preview-frame">
          <img src={imagePath} width={width} height={height} fetchpriority={selected === 0 ? 'high' : 'auto'} alt={`${title} ${concept ? "illustrative concept preview" : "screenshot"}`} />
        </div>
        <button className="dashboard-preview-arrow dashboard-preview-next" type="button" aria-label="Next dashboard preview" onClick={() => changeScreen(1)}>›</button>
        {!reducedMotion && (
          <button className="dashboard-preview-playback" type="button" aria-label={playbackLabel} onClick={togglePlayback}>
            <span aria-hidden="true">{paused || finished ? '▶' : 'Ⅱ'}</span>
          </button>
        )}
      </div>
      {concept && <figcaption className="dashboard-concept-caption">PlacementAgent · Illustrative concept preview · Coming soon</figcaption>}
      <span className="sr-only" aria-live={playing ? 'off' : 'polite'}>{title}, preview {selected + 1} of {screens.length}</span>
    </figure>
  );
}
