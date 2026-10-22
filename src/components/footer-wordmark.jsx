import { useId, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function FooterWordmark() {
  const filterId = `footer-water-${useId().replace(/:/g, '')}`;
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const active = hovered && !reducedMotion;

  return (
    <div
      className={`footer-wordmark${active ? ' footer-wordmark-rippling' : ''}`}
      aria-hidden="true"
      onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onPointerCancel={() => setHovered(false)}
    >
      <svg className="footer-water-defs" width="0" height="0" focusable="false">
        <defs>
          <filter id={filterId} x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".004 .012" numOctaves="1" seed="12" result="water">
              {active && <animate attributeName="baseFrequency" values=".004 .012;.006 .018;.004 .012" dur="3.6s" repeatCount="indefinite" />}
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="water" scale="0" xChannelSelector="R" yChannelSelector="G">
              {active && <animate attributeName="scale" values="0;12;8;14;0" keyTimes="0;.2;.5;.8;1" dur="3.6s" repeatCount="indefinite" />}
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>
      <span className="footer-wordmark-ink" style={{ filter: active ? `url(#${filterId})` : undefined }}>v campus</span>
    </div>
  );
}
