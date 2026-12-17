import { getWhatsAppLink } from '../data/swayaData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Swaya on WhatsApp"
      className="fixed bottom-5 right-5 z-40 min-h-[52px] min-w-[52px] px-4 sm:px-5 rounded-full bg-[#1D6F42] hover:bg-[#175A35] text-white shadow-[0_8px_28px_rgba(0,0,0,0.28)] border border-[#2FA463]/40 flex items-center justify-center gap-2 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A25E]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
