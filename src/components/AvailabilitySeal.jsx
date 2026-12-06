import { useId } from 'react';

export default function AvailabilitySeal({ variant = 'hero' }) {
  const rawId = useId();
  const pathId = `seal-${rawId.replace(/:/g, '')}`;

  return (
    <div className={`seal seal--${variant}`} aria-hidden="true">
      <div className="seal__spinner">
        <svg className="seal__ring" viewBox="0 0 140 140">
          <defs>
            <path id={pathId} d="M 70,70 m -55,0 a 55,55 0 1,1 110,0 a 55,55 0 1,1 -110,0" />
          </defs>
          <text>
            <textPath href={`#${pathId}`} startOffset="0%">
              OPEN TO WORK · SECURITY ANALYST · CUDDALORE, IN ·
            </textPath>
          </text>
        </svg>
      </div>
      <div className="seal__core">
        <span className="seal__monogram">M.</span>
        <span className="seal__status">OPEN</span>
      </div>
    </div>
  );
}
