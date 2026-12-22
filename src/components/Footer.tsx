import { ExternalLink } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/siteContent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2a3539] text-slate-200 border-t-4 border-[#1db5be]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label={CONTACT_INFO.businessName}
              className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1db5be]"
            >
              <img
                src={BRAND_ASSETS.logoMark}
                alt="Super Steam Clean logo"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Truck-mounted carpet, upholstery, and rug cleaning serving Halesowen, Birmingham,
              Dudley, Solihull, and the wider West Midlands.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#1db5be]">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-[#1db5be] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#1db5be] transition-colors">
                  4-Step Process
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-[#1db5be] transition-colors">
                  Before &amp; After
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#1db5be] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#areas" className="hover:text-[#1db5be] transition-colors">
                  Areas &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#1db5be]">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-[#1db5be] transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:text-[#1db5be] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
              </li>
              <li className="pt-1">
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1db5be] hover:text-white transition-colors"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <p>&copy; {year} {CONTACT_INFO.businessName}. All rights reserved.</p>
          <p className="tabular-nums">Open {CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
