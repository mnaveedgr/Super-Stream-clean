import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/siteContent';

interface NavbarProps {
  onQuoteClick: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Areas', href: '#areas' },
];

export function Navbar({ onQuoteClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md border-b border-[#d6e2e4] shadow-sm'
          : 'bg-white border-b border-[#d6e2e4]'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={CONTACT_INFO.businessName}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1db5be]"
        >
          <img
            src={BRAND_ASSETS.logoMark}
            alt="Super Steam Clean logo"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5c6e73]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[#455459] hover:text-[#0f8089] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#1db5be] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1db5be]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onQuoteClick()}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0f8089] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1db5be] hover:text-[#16272b] active:bg-[#0c6970] active:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1db5be]"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2.5 text-[#455459] hover:bg-[#edfafa] hover:text-[#0f8089] transition-colors min-w-[44px] min-h-[44px]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#d6e2e4] bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#455459] hover:bg-[#edfafa] hover:text-[#0f8089] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#d6e2e4] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="w-full rounded-lg bg-[#0f8089] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0c6970] transition-colors min-h-[44px]"
            >
              Request Quote
            </button>
            <a
              href={CONTACT_INFO.phoneHref}
              className="w-full text-center rounded-lg border border-[#5c6e73]/40 px-4 py-2.5 text-sm font-medium text-[#455459] hover:bg-[#edfafa] hover:text-[#0f8089] tabular-nums min-h-[44px] flex items-center justify-center"
            >
              Call {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
