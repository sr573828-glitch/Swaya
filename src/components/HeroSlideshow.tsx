import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES, getWhatsAppLink } from '../data/swayaData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setCycleKey((prev) => prev + 1);
    }, 6200);

    return () => window.clearInterval(timer);
  }, []);

  const handleSelectSlide = (idx: number) => {
    setActiveIndex(idx);
    setCycleKey((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      aria-label="Swaya Featured Couture Slideshow"
      className="relative w-full min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#260913]"
    >
      {/* Cross-fading full-height slides with Ken Burns slow zoom */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              key={isActive ? `${slide.id}-${cycleKey}` : slide.id}
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              loading={idx === 0 ? 'eager' : 'lazy'}
              style={{ objectPosition: slide.objectPosition }}
              className={`w-full h-full object-cover ${
                isActive ? 'animate-ken-burns' : ''
              }`}
            />
          </div>
        );
      })}

      {/* Soft dark gradient scrim for crisp WCAG AA legibility across all frames */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 bg-gradient-to-t from-[#19050C]/90 via-[#19050C]/45 to-[#19050C]/35 md:bg-gradient-to-r md:from-[#19050C]/85 md:via-[#19050C]/50 md:to-[#19050C]/20"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-20 md:py-28">
        <div className="max-w-2xl">
          {/* Heritage Hindi + City Kicker */}
          <p className="text-xs sm:text-sm tracking-[0.14em] text-[#DFC48C] mb-3 flex items-center gap-2.5 flex-wrap">
            <span style={{ fontFamily: 'var(--font-devanagari)' }} className="tracking-normal text-sm sm:text-base">
              {BUSINESS_INFO.hindiTagline}
            </span>
            <span aria-hidden="true" className="text-[#C6A25E]/60">
              ·
            </span>
            <span>Civil Lines, Bareilly</span>
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] text-[#FAF6F0] tracking-[-0.01em] [text-wrap:balance]">
            Where Tradition Meets Royalty
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#FAF6F0]/90 leading-relaxed max-w-xl">
            Sarees, Lehengas, Suits and Dresses for every occasion
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-[#C6A25E] hover:bg-[#D5B575] active:scale-[0.99] text-[#23171A] font-medium text-sm sm:text-base tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_6px_24px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <span>Explore Collection</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 bg-[#1D6F42] hover:bg-[#175A35] active:scale-[0.99] text-white font-medium text-sm sm:text-base tracking-wide rounded-sm border border-[#2FA463]/40 transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_6px_24px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Slide Progress & Caption */}
      <div className="absolute bottom-6 left-0 right-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero lookbook slides">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => handleSelectSlide(idx)}
                  className="py-3 px-1 group focus-visible:outline-2 focus-visible:outline-[#DFC48C]"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 ${
                      isActive
                        ? 'w-10 bg-[#DFC48C]'
                        : 'w-5 bg-[#FAF6F0]/35 group-hover:bg-[#FAF6F0]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-block text-xs tracking-[0.12em] text-[#FAF6F0]/75">
            {HERO_SLIDES[activeIndex].caption}
          </span>
        </div>
      </div>
    </section>
  );
}
