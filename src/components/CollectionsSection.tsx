import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, CollectionCategory } from '../data/swayaData';
import { JharokhaFrame } from './JharokhaFrame';
import { RevealSection } from './RevealSection';

interface CollectionsSectionProps {
  onSelectCategory: (category: CollectionCategory['id']) => void;
}

export function CollectionsSection({ onSelectCategory }: CollectionsSectionProps) {
  return (
    <RevealSection id="collections" className="py-16 sm:py-24 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Luxury Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-2.5">
            Curated Silhouettes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1024] [text-wrap:balance]">
            Our Collections
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E4A50] leading-relaxed">
            Four timeless expressions of Indian craftsmanship, thoughtfully curated for weddings, festivities, and modern celebrations.
          </p>
        </div>

        {/* 4 Large Rajasthani Jharokha Arch-Framed Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {COLLECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.id)}
              className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A25E] cursor-pointer"
            >
              <div className="w-full transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <JharokhaFrame aspectClassName="aspect-[3/4]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-[1.04]"
                  />
                </JharokhaFrame>
              </div>

              <div className="mt-4 pt-1 flex items-baseline justify-between gap-3 border-b border-[#C6A25E]/25 pb-3">
                <div>
                  <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-[#4A1024] group-hover:text-[#6B1835] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#5E4A50]">
                    {item.subtitle}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C6A25E]/40 text-[#4A1024] group-hover:bg-[#4A1024] group-hover:text-[#FAF6F0] group-hover:border-[#4A1024] transition-colors duration-200 shrink-0"
                >
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
