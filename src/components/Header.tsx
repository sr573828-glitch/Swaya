import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getWhatsAppLink } from '../data/swayaData';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_ITEMS = [
  { label: 'Collections', href: '#collections' },
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Our Story', href: '#story' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = Math.max(360, window.innerHeight * 0.72);
      setIsScrolled(window.scrollY > heroThreshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerSurface = isScrolled || mobileMenuOpen
    ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#C6A25E]/30 text-[#4A1024] shadow-[0_2px_20px_rgba(74,16,36,0.06)]'
    : 'bg-gradient-to-b from-[#1A060D]/65 to-transparent border-b border-transparent text-[#FAF6F0]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerSurface}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A25E]"
          aria-label="Swaya Home"
        >
          <svg
            width="22"
            height="12"
            viewBox="0 0 40 18"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 16 Q4 10 10 10 Q13 5 20 2 Q27 5 30 10 Q36 10 38 16"
              stroke={isScrolled || mobileMenuOpen ? '#C6A25E' : '#DFC48C'}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle
              cx="20"
              cy="11"
              r="1.8"
              fill={isScrolled || mobileMenuOpen ? '#C6A25E' : '#DFC48C'}
            />
          </svg>
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] uppercase">
            Swaya
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C6A25E] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A25E] ${
                isScrolled
                  ? 'text-[#3B232B] hover:text-[#4A1024]'
                  : 'text-[#FAF6F0]/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A25E] ${
              isScrolled
                ? 'bg-[#4A1024] text-[#FAF6F0] hover:bg-[#350A19]'
                : 'bg-[#FAF6F0]/15 backdrop-blur-sm text-[#FAF6F0] border border-[#DFC48C]/50 hover:bg-[#FAF6F0] hover:text-[#4A1024]'
            }`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A25E]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-t border-[#C6A25E]/20 px-5 py-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center justify-between text-base font-medium text-[#3B232B] hover:text-[#4A1024] border-b border-[#C6A25E]/15 last:border-b-0"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#C6A25E]/20 flex items-center justify-between gap-3">
            <span
              className="text-sm text-[#8B6A2E]"
              style={{ fontFamily: 'var(--font-devanagari)' }}
            >
              परिधान को नई पहचान
            </span>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium rounded-sm bg-[#1D6F42] text-white whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
