import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/swayaData';
import { RevealSection } from './RevealSection';
import { WhatsAppIcon } from './WhatsAppIcon';

export function VisitUsSection() {
  return (
    <RevealSection
      id="visit-us"
      className="py-16 sm:py-24 bg-[#F3ECE0]/65 border-t border-[#C6A25E]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Boutique Details */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF6F0] border border-[#C6A25E]/30 p-7 sm:p-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-2.5">
                Visit Our Boutique
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1024]">
                Experience Swaya in Person
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#5E4A50] leading-relaxed">
                Step into our Civil Lines showroom for private bridal styling, saree draping assistance, and bespoke tailoring.
              </p>

              <div className="mt-8 space-y-6 pt-6 border-t border-[#C6A25E]/20">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8B6A2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8B6A2E] mb-1">
                      Address
                    </p>
                    <p className="text-sm sm:text-base text-[#23171A] leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8B6A2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8B6A2E] mb-1">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                      className="text-base sm:text-lg font-medium text-[#4A1024] hover:text-[#8B6A2E] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C6A25E]/20 flex flex-wrap gap-3">
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#4A1024] hover:bg-[#350A19] text-[#FAF6F0] text-sm font-medium tracking-wide rounded-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#DFC48C]" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppLink('Hello Swaya, I would like directions / appointment details for visiting your Bareilly boutique.')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1D6F42] hover:bg-[#175A35] text-white text-sm font-medium tracking-wide rounded-sm transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Google Maps Embed */}
          <div className="lg:col-span-7 min-h-[340px] lg:min-h-full bg-[#EDE3D4] border border-[#C6A25E]/30 overflow-hidden relative">
            <iframe
              title="Swaya Boutique Location in Civil Lines, Bareilly"
              src={BUSINESS_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
