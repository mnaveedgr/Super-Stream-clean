import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Phone, Star } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO, HERO_SLIDES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onQuoteClick: (serviceName?: string) => void;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider({ onQuoteClick }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goToSlide = useCallback((index: number) => {
    const normalized = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(normalized);
    setProgressKey((k) => k + 1);
  }, []);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="top" aria-label="Featured services slideshow" className="w-full">
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] overflow-hidden bg-[#243034] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1db5be]"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fallbackTitle={slide.headline}
                className={`h-full w-full object-cover object-center ${
                  isActive && !isPaused ? 'animate-kenburns' : ''
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#243034]/94 via-[#2a3539]/76 to-[#2a3539]/28"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#243034]/75 via-transparent to-[#243034]/20"
              />
            </div>
          );
        })}

        <div className="relative z-20 mx-auto flex min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="my-auto max-w-2xl pt-4 pb-8">
            <div key={currentSlide.id} className="animate-fade-up">
              <p className="mb-4 text-sm font-semibold tracking-wide text-[#5fd8e0]">
                {currentSlide.eyebrow}
              </p>
              <h1 className="font-display text-[clamp(2.15rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                {currentSlide.headline}
              </h1>
              <p className="mt-5 max-w-[58ch] text-base sm:text-lg leading-relaxed text-slate-100">
                {currentSlide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {currentSlide.ctaTarget === '#quote' ? (
                  <button
                    type="button"
                    onClick={() => onQuoteClick(currentSlide.servicePreset)}
                    className="inline-flex items-center justify-center rounded-lg bg-[#1db5be] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#16272b] hover:bg-[#3ad0da] transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {currentSlide.ctaLabel}
                  </button>
                ) : (
                  <a
                    href={currentSlide.ctaTarget}
                    className="inline-flex items-center justify-center rounded-lg bg-[#1db5be] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#16272b] hover:bg-[#3ad0da] transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {currentSlide.ctaLabel}
                  </a>
                )}

                <a
                  href={currentSlide.secondaryTarget}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 backdrop-blur-sm px-5 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-[#1db5be]/25 hover:border-[#1db5be] transition-colors whitespace-nowrap shrink-0 min-h-[48px] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {currentSlide.secondaryTarget.startsWith('tel:') && (
                    <Phone className="h-4 w-4 text-[#5fd8e0]" aria-hidden="true" />
                  )}
                  <span>{currentSlide.secondaryLabel}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex items-center gap-3" role="tablist" aria-label="Select slide">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => goToSlide(idx)}
                    className="group relative flex h-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1db5be]"
                  >
                    <span
                      className={`block h-[3px] overflow-hidden rounded-full transition-all duration-300 ${
                        isActive ? 'w-14 sm:w-20 bg-white/30' : 'w-6 sm:w-8 bg-white/35 group-hover:bg-white/60'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={progressKey}
                          className={`block h-full w-full bg-[#1db5be] ${
                            !isPaused ? 'animate-progress-fill' : ''
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-medium text-slate-200 tabular-nums">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-[#243034]/60 text-white hover:bg-[#1db5be] hover:text-[#16272b] hover:border-[#1db5be] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-[#243034]/60 text-white hover:bg-[#1db5be] hover:text-[#16272b] hover:border-[#1db5be] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-[#243034]/60 text-white hover:bg-[#1db5be] hover:text-[#16272b] hover:border-[#1db5be] transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width trust strip displaying the uploaded Google Reviews banner */}
      <div className="border-b border-[#d6e2e4] bg-[#f4f8f9]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
              <div className="rounded-xl border border-[#d6e2e4] bg-white px-5 py-3.5 w-full max-w-[400px]">
                <SafeImage
                  src={BRAND_ASSETS.logoBanner}
                  alt="Super Steam Clean logo alongside 5-star Google Reviews badge"
                  loading="eager"
                  fallbackTitle="Super Steam Clean · Google Reviews"
                  className="h-auto w-full object-contain max-h-[84px]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:pl-6 lg:border-l lg:border-[#d6e2e4]">
              <div>
                <p className="font-display text-2xl font-bold text-[#0f8089] tabular-nums">2–5 hrs</p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5c6e73]">Typical drying time</p>
              </div>
              <div>
                <p className="flex items-center gap-1 font-display text-2xl font-bold text-[#0f8089] tabular-nums">
                  5.0
                  <Star className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true" />
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5c6e73]">Google &amp; Facebook</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#0f8089] tabular-nums">7 Days</p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5c6e73]">8:00 AM – 8:00 PM</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#0f8089]">NCCA</p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5c6e73]">Guideline standards</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#d6e2e4] pt-3 text-xs text-[#5c6e73]">
            <span>
              {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
            </span>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0f8089] hover:text-[#1db5be] hover:underline"
            >
              Visit Super Steam Clean on Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
