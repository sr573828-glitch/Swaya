import { Instagram } from 'lucide-react';
import { BUSINESS_INFO, INSTAGRAM_POSTS } from '../data/swayaData';
import { RevealSection } from './RevealSection';

export function InstagramStrip() {
  return (
    <RevealSection id="instagram" className="py-16 sm:py-24 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6A2E] mb-2">
              From Our Lookbook
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4A1024]">
              On Instagram
            </h2>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 py-2.5 bg-[#C6A25E] hover:bg-[#D5B575] text-[#23171A] text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @{BUSINESS_INFO.instagramHandle}</span>
          </a>
        </div>

        {/* 6-Photo Instagram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-[#EDE3D4] border border-[#C6A25E]/25 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A25E]"
            >
              <img
                src={post.image}
                alt={post.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                style={{ objectPosition: post.objectPosition }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#260913]/80 via-[#260913]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-xs font-medium text-[#FAF6F0] tracking-wide">
                  {post.label}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
