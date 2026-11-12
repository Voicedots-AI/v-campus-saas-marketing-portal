import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const screens = [
 [
  "mentor-master",
  "Mentor Master"
 ],
 [
  "mentor-profile",
  "Add / Edit Mentor"
 ],
 [
  "assign-mentee",
  "Assign Mentee to Mentor"
 ],
 [
  "mentor-dashboard",
  "Mentor Dashboard"
 ],
 [
  "mentee-progress",
  "Mentee Progress"
 ],
 [
  "mentor-reports",
  "Mentor-Wise Reports"
 ],
 [
  "mentee-transfer",
  "Mentee Reassignment / Transfer"
 ],
 [
  "role-permissions",
  "Role & Permissions"
 ],
 [
  "audit-logs",
  "Audit Logs"
 ]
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
  const [slug, title] = screens[selected];
  const imagePath = `/images/dashboard-previews/${slug}.webp`;

  function changeScreen(direction) {
    setSelected(current => (current + direction + screens.length) % screens.length);
  }

  return (
    <figure ref={preview} className="hero-dashboard-space" aria-label="Mentor management dashboard previews">
      <div className="dashboard-preview-slide">
        <button className="dashboard-preview-arrow dashboard-preview-previous" type="button" aria-label="Previous dashboard preview" onClick={() => changeScreen(-1)}>‹</button>
        <a className="dashboard-preview-image-link" href={imagePath} target="_blank" rel="noopener">
          <img src={imagePath} width="1440" height="900" fetchpriority={selected === 0 ? 'high' : 'auto'} alt={`${title} dashboard mockup with sample data. Open full-size image in a new tab.`} />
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
