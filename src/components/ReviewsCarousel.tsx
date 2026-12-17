import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/swayaData';
import { RevealSection } from './RevealSection';

export function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 640) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, CUSTOMER_REVIEWS.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Auto-advance calmly every 6.5s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [maxIndex]);

  return (
    <RevealSection
      id="reviews"
      className="py-16 sm:py-24 bg-[#F3ECE0]/60 border-y border-[#C6A25E]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header + 5.0 Aggregate Rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-2">
              Patron Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1024]">
              Loved Across Bareilly
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1024] tabular-nums leading-none">
                5.0
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#C6A25E]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#5E4A50] tabular-nums">
                  Average from 10 verified reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer review"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#C6A25E]/45 bg-[#FAF6F0] text-[#4A1024] hover:bg-[#4A1024] hover:text-[#FAF6F0] hover:border-[#4A1024] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer review"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#C6A25E]/45 bg-[#FAF6F0] text-[#4A1024] hover:bg-[#4A1024] hover:text-[#FAF6F0] hover:border-[#4A1024] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Sliding Carousel Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translate3d(-${(safeIndex * 100) / cardsPerView}%, 0, 0)`,
            }}
          >
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="shrink-0 px-2.5 sm:px-3"
                style={{ width: `${100 / cardsPerView}%` }}
              >
                <article className="h-full bg-[#FAF6F0] border border-[#C6A25E]/30 p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C6A25E] mb-4"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#3B232B] leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C6A25E]/20">
                    <p className="font-display text-lg font-semibold text-[#4A1024]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#5E4A50] mt-0.5 flex items-center gap-1.5 flex-wrap">
                      <span>{review.occasion}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.city}</span>
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-1.5" role="tablist" aria-label="Review carousel pages">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show review group ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className="p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A25E]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6 bg-[#4A1024]' : 'w-1.5 bg-[#C6A25E]/45 hover:bg-[#C6A25E]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
