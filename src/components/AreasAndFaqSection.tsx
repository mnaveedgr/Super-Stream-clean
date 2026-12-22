import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_AREAS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function AreasAndFaqSection() {
  const [selectedAreaName, setSelectedAreaName] = useState(SERVICE_AREAS[0].name);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const selectedArea =
    SERVICE_AREAS.find((area) => area.name === selectedAreaName) ?? SERVICE_AREAS[0];

  return (
    <section id="areas" className="bg-[#f4f8f9] border-b border-[#d6e2e4] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Areas Covered */}
          <Reveal className="lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#0f8089]">Areas Covered</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
                Based in <span className="text-[#0f8089]">Halesowen</span>, serving the wider West Midlands
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5c6e73]">
                Select a town or borough below to view coverage details. Appointments are
                available 7 days a week across Birmingham and the Black Country.
              </p>

              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Select service area">
                {SERVICE_AREAS.map((area) => {
                  const isActive = area.name === selectedAreaName;
                  return (
                    <button
                      key={area.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedAreaName(area.name)}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        isActive
                          ? 'border-[#0f8089] bg-[#0f8089] text-white'
                          : 'border-[#d6e2e4] bg-white text-[#5c6e73] hover:border-[#1db5be] hover:text-[#0f8089]'
                      }`}
                    >
                      {area.name}
                    </button>
                  );
                })}
              </div>

              <div
                key={selectedArea.name}
                className="animate-fade-up mt-6 rounded-xl border border-[#d6e2e4] bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#1db5be]" aria-hidden="true" />
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-display text-xl font-bold text-[#455459]">
                        {selectedArea.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#0f8089]">
                        {selectedArea.region}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5c6e73]">
                      {selectedArea.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Frequently Asked Questions */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#0f8089]">Common Questions</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
                Answers before your <span className="text-[#0f8089]">appointment</span>
              </h2>

              <div className="mt-6 divide-y divide-[#d6e2e4] rounded-xl border border-[#d6e2e4] bg-white overflow-hidden">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left hover:bg-[#edfafa] transition-colors min-h-[54px]"
                      >
                        <span
                          className={`font-display text-[15px] sm:text-base font-semibold ${
                            isOpen ? 'text-[#0f8089]' : 'text-[#455459]'
                          }`}
                        >
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5c6e73] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1db5be]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="animate-fade-up border-t border-[#e9f1f2] bg-[#fafdfd] px-5 py-4 sm:px-6 text-sm leading-relaxed text-[#5c6e73]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
