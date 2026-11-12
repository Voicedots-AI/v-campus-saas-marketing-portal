import { useId, type ReactNode } from 'react';
import './feature-bento.css';

export type FeatureBentoItem = {
  id: string;
  title: string;
  description: string;
  illustration: ReactNode;
  icon?: ReactNode;
  caption?: ReactNode;
  href?: string;
  linkLabel?: string;
  tone?: 'blue' | 'green' | 'neutral';
  span?: 1 | 2;
};

export type FeatureBentoProps = {
  id?: string;
  heading: ReactNode;
  eyebrow?: string;
  intro?: ReactNode;
  items: readonly FeatureBentoItem[];
  sectionLink?: { label: string; href: string };
};

export function FeatureBento({
  id,
  heading,
  eyebrow,
  intro,
  items,
  sectionLink,
}: FeatureBentoProps) {
  const headingId = useId();

  return (
    <section id={id} className="feature-bento" aria-labelledby={headingId}>
      <div className="feature-bento__heading">
        {eyebrow && <p className="feature-bento__eyebrow">{eyebrow}</p>}
        <h2 id={headingId}>{heading}</h2>
        {intro != null && <div className="feature-bento__intro">{intro}</div>}
      </div>

      <div className="feature-bento__grid">
        {items.map((item) => (
          <article
            key={item.id}
            className="feature-bento__card"
            data-tone={item.tone ?? 'neutral'}
            data-span={item.span ?? 1}
            data-linked={item.href ? 'true' : undefined}
          >
            <figure className="feature-bento__figure" aria-hidden={item.caption == null || undefined}>
              <div className="feature-bento__canvas" aria-hidden="true">
                {item.illustration}
              </div>
              {item.caption != null && <figcaption>{item.caption}</figcaption>}
            </figure>

            <div className="feature-bento__body">
              {item.icon != null && <div className="feature-bento__icon" aria-hidden="true">{item.icon}</div>}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.href && (
                <a className="feature-bento__link" href={item.href}>
                  {item.linkLabel ?? `Explore ${item.title}`}
                  <span className="feature-bento__arrow" aria-hidden="true">&rarr;</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {sectionLink && (
        <a className="feature-bento__section-link" href={sectionLink.href}>
          {sectionLink.label}
          <span className="feature-bento__arrow" aria-hidden="true">&rarr;</span>
        </a>
      )}
    </section>
  );
}
