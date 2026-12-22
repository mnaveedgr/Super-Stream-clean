import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES, ServiceCategory, ServiceItem } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'domestic', label: 'Domestic' },
  { id: 'specialist', label: 'Specialist' },
  { id: 'commercial', label: 'Commercial' },
];

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const visibleServices =
    filter === 'all'
      ? [...SERVICES].sort((a, b) =>
          a.id === 'commercial-cleaning' ? 1 : b.id === 'commercial-cleaning' ? -1 : 0
        )
      : SERVICES.filter((service) => service.category === filter);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#d6e2e4] pb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0f8089]">Cleaning Services</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
                Specialist care for <span className="text-[#0f8089]">carpets, sofas, rugs</span>, and commercial spaces
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter cleaning services"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#e9f1f2] p-1 self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-[#1db5be] ${
                      isActive
                        ? 'bg-[#0f8089] text-white shadow-sm'
                        : 'text-[#5c6e73] hover:text-[#455459]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const isHeroWide = filter === 'all' && service.id === 'carpet-cleaning';
            const isFullBanner = filter === 'all' && service.id === 'commercial-cleaning';
            const spanClass = isFullBanner
              ? 'md:col-span-2 lg:col-span-3'
              : isHeroWide
              ? 'md:col-span-2 lg:col-span-2'
              : 'col-span-1';

            return (
              <Reveal key={service.id} delayMs={Math.min(index * 60, 240)} className={spanClass}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#d6e2e4] bg-white transition-colors duration-200 hover:border-[#1db5be] ${
                    isHeroWide || isFullBanner ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {service.image && (
                    <div
                      className={`relative overflow-hidden bg-[#e9f1f2] ${
                        isFullBanner
                          ? 'aspect-[16/9] lg:aspect-auto lg:col-span-5 lg:h-full'
                          : isHeroWide
                          ? 'aspect-[16/10] lg:aspect-auto lg:col-span-6 lg:h-full'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fallbackTitle={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 ${
                      isFullBanner
                        ? 'lg:col-span-7 lg:p-8'
                        : isHeroWide
                        ? 'lg:col-span-6 lg:p-8'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#5c6e73]">
                        <span className="capitalize">{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Drying {service.dryingTime}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl lg:text-2xl font-bold tracking-tight text-[#455459]">
                        <span className="text-[#0f8089] tabular-nums">{service.index}.</span>{' '}
                        {service.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-relaxed text-[#5c6e73]">
                        {service.summary}
                      </p>

                      {(isHeroWide || isFullBanner || !service.image) && (
                        <ul className="mt-5 space-y-2 border-t border-[#e9f1f2] pt-4 text-sm text-[#455459]">
                          {service.highlights.slice(0, isFullBanner ? 4 : 3).map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#1db5be]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#e9f1f2] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f8089] hover:text-[#1db5be] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1db5be]"
                      >
                        <span>View details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectServiceForQuote(service.title)}
                        className="rounded-md bg-[#0f8089] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1db5be] hover:text-[#16272b] transition-colors whitespace-nowrap shrink-0"
                      >
                        Get a quote
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#243034]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#d6e2e4] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {activeService.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#e9f1f2]">
                <SafeImage
                  src={activeService.image}
                  alt={activeService.imageAlt ?? activeService.title}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#455459] shadow-md hover:bg-[#1db5be] hover:text-[#16272b] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium text-[#5c6e73]">
                <span className="capitalize">{activeService.category} service</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Typical drying: {activeService.dryingTime}</span>
              </div>

              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#455459]"
              >
                <span className="text-[#0f8089] tabular-nums">{activeService.index}.</span>{' '}
                {activeService.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#5c6e73]">
                {activeService.fullDescription}
              </p>

              <div className="mt-6 border-t border-[#d6e2e4] pt-5">
                <h4 className="font-display text-sm font-semibold text-[#0f8089]">
                  What is included
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#455459]">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1db5be]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#d6e2e4] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-lg border border-[#5c6e73]/40 px-4 py-2.5 text-sm font-medium text-[#455459] hover:bg-[#e9f1f2] transition-colors min-h-[44px]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeService.title;
                    setActiveService(null);
                    onSelectServiceForQuote(selected);
                  }}
                  className="rounded-lg bg-[#0f8089] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1db5be] hover:text-[#16272b] transition-colors min-h-[44px]"
                >
                  Request Quote for {activeService.title}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
