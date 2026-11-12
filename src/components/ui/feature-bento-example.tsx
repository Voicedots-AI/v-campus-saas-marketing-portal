import { FeatureBento, type FeatureBentoItem } from './feature-bento';

function ActivityIllustration() {
  return (
    <div style={{ display: 'flex', alignItems: 'end', gap: 8 }}>
      {[30, 44, 36, 58, 72, 64].map((height) => (
        <span
          key={height}
          style={{
            width: 16,
            height,
            borderRadius: 4,
            background: 'var(--feature-bento-blue, #084DB5)',
          }}
        />
      ))}
    </div>
  );
}

const samples: readonly [string, string, string, 1 | 2][] = [
  ['activity', 'Activity overview', 'See recent changes across your workspace.', 2],
  ['notes', 'Shared notes', 'Keep meeting notes and decisions together.', 1],
  ['tasks', 'Task lists', 'Organize work into steps with clear owners.', 1],
  ['calendar', 'Calendar', 'See upcoming dates alongside your work.', 1],
  ['files', 'File library', 'Give your team one place to find reference material.', 2],
  ['history', 'Version history', 'Review edits and see what changed.', 1],
  ['templates', 'Templates', 'Start recurring work from a reusable format.', 1],
  ['search', 'Workspace search', 'Find related notes, tasks, and files.', 2],
  ['labels', 'Labels', 'Group related items across projects.', 1],
  ['reminders', 'Reminders', 'Set a time to revisit pending work.', 1],
  ['exports', 'Exports', 'Keep a copy of selected records.', 1],
  ['access', 'Access settings', 'Review who can read or edit shared material.', 2],
];

const items: FeatureBentoItem[] = samples.map(([id, title, description, span]) => ({
  id,
  title,
  description,
  span,
  illustration: id === 'activity'
    ? <ActivityIllustration />
    : <span style={{ fontSize: 36, opacity: 0.45 }}>{title.charAt(0)}</span>,
  ...(id === 'activity' && {
    tone: 'blue' as const,
    caption: 'Six weeks of sample activity',
    href: '#activity-details',
    linkLabel: 'About the activity chart',
  }),
}));

export function FeatureBentoExample() {
  return (
    <>
      <FeatureBento heading="Tools for everyday work" items={items} />
      <section id="activity-details">
        <h2>About the activity chart</h2>
        <p>Each bar represents one week of sample workspace activity.</p>
      </section>
    </>
  );
}
