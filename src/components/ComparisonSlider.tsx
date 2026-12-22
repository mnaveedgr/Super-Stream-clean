import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BRAND_ASSETS } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const COMPARISON_VIEWS = [
  {
    id: 'carpet',
    label: 'Wool Carpet Pile',
    caption: 'Deep soil, traffic-lane dullness, and matted fibres lifted back to bright velvet lines.',
    image: BRAND_ASSETS.serviceCrb,
    imageAlt: 'Comparison showing dull heavily trafficked beige carpet versus freshly agitated bright pile',
  },
  {
    id: 'rug',
    label: 'Oriental Rug',
    caption: 'Compacted dust and yellowing softened across woven navy, teal, and cream wool fibres.',
    image: BRAND_ASSETS.serviceRug,
    imageAlt: 'Comparison showing muted dusty Oriental rug versus crisp freshly restored rug colours',
  },
];

export function ComparisonSlider() {
  const [sliderValue, setSliderValue] = useState(50);
  const [activeViewId, setActiveViewId] = useState(COMPARISON_VIEWS[0].id);

  const activeView =
    COMPARISON_VIEWS.find((view) => view.id === activeViewId) ?? COMPARISON_VIEWS[0];

  return (
    <section id="results" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0f8089]">Interactive Restoration Preview</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
                Slide to see the <span className="text-[#0f8089]">difference deep extraction</span> makes
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5c6e73]">
                Heavy foot traffic, young children, and pets gradually dull fibres and trap dry
                grit beneath the surface. Drag the handle across the frame to preview how
                professional agitation and hot-water rinsing brighten tone and definition.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Choose comparison surface">
                {COMPARISON_VIEWS.map((view) => {
                  const isActive = view.id === activeViewId;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveViewId(view.id);
                        setSliderValue(50);
                      }}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        isActive
                          ? 'border-[#0f8089] bg-[#0f8089] text-white'
                          : 'border-[#d6e2e4] bg-white text-[#5c6e73] hover:border-[#1db5be] hover:text-[#0f8089]'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-[#d6e2e4] pt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderValue(12)}
                  className="rounded-md border border-[#d6e2e4] bg-[#f4f8f9] px-3 py-1.5 text-xs font-semibold text-[#455459] hover:border-[#1db5be] hover:text-[#0f8089] transition-colors"
                >
                  Show Before
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(50)}
                  className="rounded-md border border-[#d6e2e4] bg-[#f4f8f9] px-3 py-1.5 text-xs font-semibold text-[#455459] hover:border-[#1db5be] hover:text-[#0f8089] transition-colors"
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSliderValue(88)}
                  className="rounded-md border border-[#d6e2e4] bg-[#f4f8f9] px-3 py-1.5 text-xs font-semibold text-[#455459] hover:border-[#1db5be] hover:text-[#0f8089] transition-colors"
                >
                  Show After
                </button>
              </div>
              <p className="mt-3 text-xs text-[#5c6e73]">{activeView.caption}</p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#d6e2e4] bg-[#2a3539] select-none">
                <SafeImage
                  src={activeView.image}
                  alt={activeView.imageAlt}
                  fallbackTitle={activeView.label}
                  className="h-full w-full object-cover"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
                >
                  <SafeImage
                    src={activeView.image}
                    alt=""
                    fallbackTitle={activeView.label}
                    className="h-full w-full object-cover brightness-[0.68] contrast-[0.9] saturate-[0.38] sepia-[0.26]"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${sliderValue}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1db5be] text-[#16272b] shadow-lg">
                    <MoveHorizontal className="h-5 w-5" />
                  </div>
                </div>

                <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-md bg-[#2a3539]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Before (Illustrative)
                </span>
                <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-md bg-[#0f8089]/95 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  After Steam Clean
                </span>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  aria-label="Adjust before and after comparison slider"
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
