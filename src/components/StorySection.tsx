import { BUSINESS_INFO } from '../data/swayaData';
import { JharokhaFrame } from './JharokhaFrame';
import { RevealSection } from './RevealSection';
import { SwayaLogo } from './SwayaLogo';

export function StorySection() {
  return (
    <RevealSection id="story" className="py-16 sm:py-24 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-3">
              The Swaya Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1024] leading-[1.12] [text-wrap:balance]">
              Crafted with Patience, Draped with Grace
            </h2>

            <p className="mt-6 text-base sm:text-[1.0625rem] text-[#3B232B] leading-relaxed">
              Rooted in the royal textile traditions of Uttar Pradesh and beyond, Swaya brings thoughtfully curated sarees, lehengas, suits, and contemporary dresses to Civil Lines, Bareilly. Every ensemble celebrates fine hand embroidery—from delicate zardozi and gota patti to luminous tissue organza and heirloom Banarasi silk—tailored with modern ease so you move effortlessly through every celebration.
            </p>

            <div className="mt-8 pt-7 border-t border-[#C6A25E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-display italic text-xl sm:text-2xl text-[#4A1024]">
                  “{BUSINESS_INFO.tagline}”
                </p>
              </div>
              <div className="shrink-0 self-start sm:self-center">
                <SwayaLogo variant="dark" size="sm" showHindiTagline />
              </div>
            </div>
          </div>

          {/* Right Boutique Interior Photograph in Jharokha Arch */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="max-w-lg mx-auto lg:ml-auto lg:mr-0">
              <JharokhaFrame aspectClassName="aspect-[4/3]">
                <img
                  src="/src/assets/images/swaya_boutique_interior_1797407394507.jpg"
                  alt="Inside the Swaya luxury ethnic wear boutique in Civil Lines, Bareilly"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </JharokhaFrame>
              <p className="mt-3 text-center text-xs tracking-[0.12em] text-[#5E4A50]">
                Swaya Boutique · Civil Lines, Bareilly
              </p>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
