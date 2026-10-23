import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { JourneyExperiment } from './journey-experiment';
import { Button } from './ui/button';

const views = [
  { id: 'video', label: 'Watch the film', detail: '60 seconds' },
  { id: 'animation', label: 'Explore the scroll journey', detail: 'At your pace' },
];

function JourneyFilm() {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [played, setPlayed] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  function play() {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    setError('');
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => setError('Use the video controls to start playback, or open the chaptered player below.'));
  }

  return (
    <div id="career-journey" className="journey-film">
      <div className="journey-film-frame">
        <video
          ref={videoRef}
          className="journey-film-video"
          controls={started}
          playsInline
          preload="none"
          poster="/media/vcampus-explainer-poster.jpg"
          width="1920"
          height="1080"
          aria-label="v campus: preparation to opportunity, a 60-second film with English narration and on-screen text"
          onPlay={() => { setStarted(true); setPlayed(true); setError(''); }}
          onEnded={() => setStarted(false)}
          onError={() => setError('The film could not load. Open the chaptered player or download the video below.')}
        >
          <source src="/media/vcampus-explainer-natural-voice.mp4" type="video/mp4" />
          <track kind="captions" src="/media/vcampus-explainer-60s.vtt" srcLang="en" label="English" />
          Your browser does not support video. <a href="/media/vcampus-explainer-natural-voice.mp4">Download the film</a>.
        </video>
        {!started && <div className="journey-film-cover">
          <Button type="button" className="journey-film-play" aria-label={played ? 'Replay the 60-second story' : 'Play the 60-second story'} onClick={play}>
            <span className="journey-play-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13L19 12Z" fill="currentColor" /></svg></span>
            <span>{played ? 'Watch the story again' : 'Play the 60-second story'}<small>Preparation. Progress. Opportunity.</small></span>
          </Button>
        </div>}
      </div>
      <div className="journey-film-meta">
        <span>English narration <i aria-hidden="true">·</i> On-screen text <i aria-hidden="true">·</i> All eight modules</span>
        <div><a href="/video-preview.html" target="_blank" rel="noopener noreferrer">Open chaptered player ↗</a><a href="/media/vcampus-explainer-transcript.txt" download>Read the transcript ↓</a></div>
      </div>
      {error && <p className="journey-film-error" role="status">{error}</p>}
    </div>
  );
}

export function JourneyComparison({ onDemo }) {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const mode = params.get('journey') === 'animation' ? 'animation' : 'video';
  const anchorRef = useRef(null);
  const tabsRef = useRef([]);

  function changeView(next) {
    if (next === mode) return;
    const updated = new URLSearchParams(location.search);
    if (next === 'animation') updated.set('journey', 'animation');
    else updated.delete('journey');
    navigate({ pathname: location.pathname, search: updated.toString() ? `?${updated}` : '', hash: location.hash }, { replace: true, preventScrollReset: true });
    // Switching from deep within the pinned story should return to its controls.
    requestAnimationFrame(() => anchorRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  }

  function tabKey(event, index) {
    const target = { ArrowRight: (index + 1) % views.length, ArrowLeft: (index + views.length - 1) % views.length, Home: 0, End: views.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    changeView(views[target].id);
    tabsRef.current[target]?.focus();
  }

  return (
    <section className="journey-comparison" aria-labelledby="journey-comparison-title">
      <div className="journey-comparison-intro">
        <div><div className="eyebrow">FROM CAMPUS TO CORPORATE</div><h2 id="journey-comparison-title">See preparation become progress.</h2></div>
        <p>See how institutions guide career readiness and employers review connected candidate evidence.</p>
      </div>
      <div className="journey-switch-anchor" ref={anchorRef} aria-hidden="true" />
      <div className="journey-mode-rail">
        <div className="journey-mode-tabs" role="tablist" aria-label="Choose how to explore the readiness and recruitment journey">
          {views.map((view, index) => <button
            key={view.id}
            ref={element => { tabsRef.current[index] = element; }}
            type="button"
            role="tab"
            id={`journey-tab-${view.id}`}
            aria-selected={mode === view.id}
            aria-controls={`journey-panel-${view.id}`}
            tabIndex={mode === view.id ? 0 : -1}
            onClick={() => changeView(view.id)}
            onKeyDown={event => tabKey(event, index)}
          >{view.label}{' '}<span>{view.detail}</span></button>)}
        </div>
        <span className="journey-mode-hint">One connected journey. Two ways to explore.</span>
      </div>
      <div id="journey-panel-video" role="tabpanel" aria-labelledby="journey-tab-video" hidden={mode !== 'video'} tabIndex={0}>
        {mode === 'video' && <JourneyFilm />}
      </div>
      <div id="journey-panel-animation" className="journey-animation-panel" role="tabpanel" aria-labelledby="journey-tab-animation" hidden={mode !== 'animation'} tabIndex={0}>
        {mode === 'animation' && <JourneyExperiment onDemo={onDemo} />}
      </div>
    </section>
  );
}
