import { careerPillars } from '../data/site-content';
import { FeatureBento } from './ui/feature-bento';
import './module-bento.css';

function PillarPhoto({ name }) {
  return (
    <img
      className="pillar-photo"
      src={`/images/${name}.webp`}
      alt=""
      width="1100"
      height="733"
      loading="lazy"
      decoding="async"
    />
  );
}

function AssessmentIllustration() {
  const scores = [
    ['Communication', 82],
    ['Problem solving', 68],
    ['Role alignment', 76],
  ];

  return (
    <div className="pillar-preview">
      <strong>Sample competency scorecard</strong>
      {scores.map(([label, value]) => (
        <div className="pillar-preview__score" key={label}>
          <span>{label}</span>
          <span>{value}%</span>
          <div className="pillar-preview__track"><span style={{ width: `${value}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

function CoachIllustration() {
  return (
    <div className="pillar-preview">
      <strong>Your development plan</strong>
      <ol className="pillar-preview__steps">
        <li>Practise structured answers</li>
        <li>Build a role-specific project</li>
        <li>Retake the interview</li>
      </ol>
    </div>
  );
}

function RecruitmentIllustration() {
  return (
    <div className="pillar-preview">
      <strong>Sample recruitment pipeline</strong>
      <div className="pillar-preview__rounds">
        {['Shortlist', 'Interview', 'Review'].map((stage) => <span key={stage}>{stage}</span>)}
      </div>
    </div>
  );
}

const presentations = {
  '/solutions/ai-interviews': {
    tone: 'blue',
    illustration: <PillarPhoto name="interview-practice" />,
    caption: 'Practice today. Show up with confidence.',
    linkLabel: 'Explore AI interviews',
  },
  '/solutions/ai-assessments': {
    illustration: <AssessmentIllustration />,
    linkLabel: 'Explore interview assessment',
  },
  '/solutions/ai-career-coach': {
    span: 2,
    tone: 'green',
    illustration: <CoachIllustration />,
    linkLabel: 'Explore the AI career coach',
  },
  '/solutions/candidate-scorecard': {
    illustration: (
      <div className="pillar-preview">
        <strong>Sample candidate profile</strong>
        <div className="pillar-preview__rounds">
          <span>Interview evidence</span>
          <span>Progress history</span>
          <span>Sharing permissions</span>
        </div>
      </div>
    ),
    linkLabel: 'Explore the candidate scorecard',
  },
  '/solutions/recruitment-intelligence': {
    illustration: <RecruitmentIllustration />,
    linkLabel: 'Explore recruitment intelligence',
  },
  '/solutions/placement-command-center': {
    span: 2,
    tone: 'green',
    illustration: <PillarPhoto name="placement-team" />,
    caption: 'A shared view. A clearer way forward.',
    linkLabel: 'Explore placement intelligence',
  },
};

const items = careerPillars.map(([title, description, href]) => ({
  id: href,
  title,
  description,
  href,
  ...presentations[href],
}));

export function ModuleBento() {
  return (
    <FeatureBento
      id="solutions"
      eyebrow="ONE ECOSYSTEM. CONNECTED INTELLIGENCE."
      heading="From preparation to informed decisions."
      intro="From career preparation to the next opportunity. Six connected capabilities. One continuous journey."
      items={items}
      sectionLink={{ label: 'Explore all eight platform modules', href: '/platform' }}
    />
  );
}
