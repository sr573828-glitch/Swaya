import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CollectionCategory,
  NEW_ARRIVALS,
  getWhatsAppLink,
} from '../data/swayaData';
import { RevealSection } from './RevealSection';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NewArrivalsSectionProps {
  highlightedCategory: CollectionCategory['id'] | 'All';
  onClearFilter: () => void;
}

export function NewArrivalsSection({
  highlightedCategory,
  onClearFilter,
}: NewArrivalsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.min(380, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  // Show all 6 horizontally scrolling products, or move selected category items first when user tapped a collection
  const orderedArrivals =
    highlightedCategory === 'All'
      ? NEW_ARRIVALS
      : [
          ...NEW_ARRIVALS.filter((p) => p.category === highlightedCategory),
          ...NEW_ARRIVALS.filter((p) => p.category !== highlightedCategory),
        ];

  return (
    <RevealSection
      id="new-arrivals"
      className="py-16 sm:py-24 bg-[#F3ECE0]/55 border-y border-[#C6A25E]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header + Scroll Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-2">
              Fresh at Civil Lines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1024]">
              New Arrivals
            </h2>
            {highlightedCategory !== 'All' && (
              <div className="mt-2 flex items-center gap-3 text-sm text-[#5E4A50]">
                <span>Highlighting {highlightedCategory} first</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onClearFilter}
                  className="text-[#4A1024] underline underline-offset-4 hover:text-[#8B6A2E] cursor-pointer"
                >
                  Reset order
                </button>
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCards('left')}
              aria-label="Scroll new arrivals left"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#C6A25E]/45 bg-[#FAF6F0] text-[#4A1024] hover:bg-[#4A1024] hover:text-[#FAF6F0] hover:border-[#4A1024] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('right')}
              aria-label="Scroll new arrivals right"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#C6A25E]/45 bg-[#FAF6F0] text-[#4A1024] hover:bg-[#4A1024] hover:text-[#FAF6F0] hover:border-[#4A1024] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Row of 6 Product Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {orderedArrivals.map((product) => {
            const isHighlighted =
              highlightedCategory !== 'All' &&
              product.category === highlightedCategory;

            return (
              <article
                key={product.id}
                className={`snap-start shrink-0 w-[76vw] sm:w-[300px] lg:w-[320px] bg-[#FAF6F0] border transition-all duration-300 flex flex-col ${
                  isHighlighted
                    ? 'border-[#C6A25E] shadow-[0_8px_28px_rgba(74,16,36,0.09)]'
                    : 'border-[#C6A25E]/25 hover:border-[#C6A25E]/70'
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE3D4]">
                  <img
                    src={product.image}
                    alt={product.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    style={{ objectPosition: product.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#8B6A2E] tracking-[0.06em] flex items-center gap-1.5">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-[#5E4A50]">
                        {product.fabricNote}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl sm:text-[1.35rem] font-semibold text-[#4A1024] leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `Hello Swaya, I would like to enquire about "${product.name}" (${product.category}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#4A1024] hover:bg-[#350A19] text-[#FAF6F0] text-xs sm:text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#DFC48C]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
