import { HIGHLIGHTS } from '../data/swayaData';
import { RevealSection } from './RevealSection';

export function HighlightsStrip() {
  return (
    <RevealSection
      id="highlights"
      className="bg-[#F3ECE0]/65 border-b border-[#C6A25E]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#C6A25E]/25">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className="md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col items-start"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-medium tracking-[0.16em] text-[#8B6A2E] tabular-nums">
                  0{idx + 1}.
                </span>
                <h2 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-[#4A1024] tracking-tight">
                  {item.title}
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#5E4A50] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
