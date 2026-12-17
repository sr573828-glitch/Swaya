import { ReactNode, useId } from 'react';

interface JharokhaFrameProps {
  children: ReactNode;
  className?: string;
  aspectClassName?: string;
  showDoubleBorder?: boolean;
}

/**
 * Architectural Rajasthani scalloped palace arch (jharokha) photo frame.
 * Uses a normalized SVG clipPath so any image or card content inherits the
 * cusped arch silhouette cleanly, paired with a crisp champagne-gold hairline.
 */
export function JharokhaFrame({
  children,
  className = '',
  aspectClassName = 'aspect-[3/4]',
  showDoubleBorder = true,
}: JharokhaFrameProps) {
  const rawId = useId();
  const clipId = `jharokha-clip-${rawId.replace(/:/g, '')}`;

  const normalizedArchPath =
    'M 0,0.32 Q 0,0.24 0.10,0.24 Q 0.12,0.16 0.22,0.18 Q 0.25,0.10 0.35,0.12 Q 0.41,0.06 0.50,0.03 Q 0.59,0.06 0.65,0.12 Q 0.75,0.10 0.78,0.18 Q 0.88,0.16 0.90,0.24 Q 1,0.24 1,0.32 L 1,1 L 0,1 Z';

  const outerViewBoxPath =
    'M 0.5,32 Q 0.5,24 10,24 Q 12,16 22,18 Q 25,10 35,12 Q 41,6 50,3 Q 59,6 65,12 Q 75,10 78,18 Q 88,16 90,24 Q 99.5,24 99.5,32 L 99.5,99.5 L 0.5,99.5 Z';

  const innerViewBoxPath =
    'M 2.5,33 Q 2.5,26 11.5,26 Q 13.5,18.5 23,20 Q 26,12.5 35.5,14.5 Q 41.5,8.5 50,5.5 Q 58.5,8.5 64.5,14.5 Q 74,12.5 77,20 Q 86.5,18.5 88.5,26 Q 97.5,26 97.5,33 L 97.5,97.5 L 2.5,97.5 Z';

  return (
    <div className={`relative w-full ${aspectClassName} ${className}`}>
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={normalizedArchPath} />
          </clipPath>
        </defs>
      </svg>

      {/* Clipped photographic surface */}
      <div
        className="w-full h-full overflow-hidden bg-[#EDE3D4]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>

      {/* Champagne-gold architectural jharokha hairline border */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d={outerViewBoxPath}
          fill="none"
          stroke="#C6A25E"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          opacity="0.85"
        />
        {showDoubleBorder && (
          <path
            d={innerViewBoxPath}
            fill="none"
            stroke="#C6A25E"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
            opacity="0.45"
          />
        )}
      </svg>
    </div>
  );
}
