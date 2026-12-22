import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  return (
    <section id="process" className="bg-[#f4f8f9] border-y border-[#d6e2e4] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0f8089]">The 4-Step Method</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
              How our <span className="text-[#0f8089]">truck-mounted system</span> achieves a deeper clean
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#5c6e73]">
              Every carpet clean follows four methodical stages so embedded dry grit is lifted out
              first and fibres are left fresh, upright, and free of sticky residue.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Interactive Step List */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-2">
              <div className="flex flex-col divide-y divide-[#d6e2e4] rounded-xl border border-[#d6e2e4] bg-white overflow-hidden">
                {PROCESS_STEPS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className={`text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1db5be] ${
                        isActive ? 'bg-[#edfafa]' : 'bg-white hover:bg-[#f4f8f9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-display text-lg font-bold tracking-tight ${
                            isActive ? 'text-[#0f8089]' : 'text-[#455459]'
                          }`}
                        >
                          {item.step}. {item.shortTitle}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive ? 'text-[#1db5be] translate-x-0.5' : 'text-[#9ab0b5]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-sm text-[#5c6e73]">{item.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs font-medium text-[#5c6e73] tabular-nums">
                  Step {currentStep.step} of 0{PROCESS_STEPS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous step"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0f8089] bg-white text-[#0f8089] hover:bg-[#0f8089] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next step"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0f8089] bg-[#0f8089] text-white hover:bg-[#1db5be] hover:border-[#1db5be] hover:text-[#16272b] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Step Showcase Card */}
            <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-xl border border-[#d6e2e4] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e9f1f2]">
                {PROCESS_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    aria-hidden={idx !== activeIndex}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              <div key={currentStep.step} className="animate-fade-up flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold text-[#0f8089] tabular-nums">
                    Step {currentStep.step} · {currentStep.shortTitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#455459]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5c6e73]">
                    {currentStep.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#e9f1f2] pt-4 text-sm font-medium text-[#455459]">
                  Key benefit: <span className="font-normal text-[#5c6e73]">{currentStep.benefit}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
