import { Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/swayaData';
import { SwayaLogo } from './SwayaLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const QUICK_LINKS = [
  { label: 'Our Collections', href: '#collections' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'The Swaya Story', href: '#story' },
  { label: 'Customer Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export function Footer() {
  return (
    <footer className="bg-[#350A19] text-[#FAF6F0] border-t border-[#C6A25E]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand Crest Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <SwayaLogo
              variant="light"
              size="md"
              showHindiTagline
              showEnglishTagline
            />
            <p className="mt-5 text-sm text-[#FAF6F0]/75 leading-relaxed max-w-sm">
              Sarees, Lehengas, Suits, and contemporary ethnic Dresses curated for timeless celebrations in Bareilly.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#DFC48C] tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FAF6F0]/80 hover:text-[#DFC48C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique Address & Social */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#DFC48C] tracking-wide mb-4">
              Boutique & Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6F0]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A25E] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A25E] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                  className="hover:text-[#DFC48C] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#C6A25E] shrink-0" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFC48C] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#C6A25E] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFC48C] transition-colors"
                >
                  @{BUSINESS_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF6F0]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF6F0]/60">
          <p>© {new Date().getFullYear()} Swaya, Bareilly. All rights reserved.</p>
          <p>{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
