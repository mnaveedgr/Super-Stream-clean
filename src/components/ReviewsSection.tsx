import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO, TESTIMONIALS } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section id="reviews" className="bg-[#344247] py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#5fd8e0]">Customer Feedback</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.55rem)] font-bold tracking-tight text-white [text-wrap:balance]">
                Trusted by homeowners across <span className="text-[#1db5be]">Halesowen and Birmingham</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
                Jonathan personally handles quotes, equipment setup, and every clean—earning
                5-star reviews on Google and Facebook for punctuality, honest advice, and thorough
                results.
              </p>

              <div className="mt-7 max-w-[340px] rounded-xl bg-white p-3.5 shadow-sm">
                <SafeImage
                  src={BRAND_ASSETS.logoBanner}
                  alt="Super Steam Clean 5-star Google Reviews badge"
                  fallbackTitle="5-Star Google Reviews"
                  className="h-auto w-full object-contain max-h-[68px]"
                />
              </div>

              <div className="mt-6">
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1db5be] px-5 py-2.5 text-sm font-semibold text-[#16272b] hover:bg-[#3ad0da] transition-colors min-h-[44px]"
                >
                  <span>Read more on Facebook</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#2a3539] p-7 sm:p-10 min-h-[300px]">
                <div key={activeReview.id} className="animate-fade-up">
                  <div className="flex items-center gap-1" aria-label={`${activeReview.rating} out of 5 stars`}>
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-5 w-5 fill-[#f59e0b] text-[#f59e0b]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-6 font-display text-xl sm:text-2xl font-medium leading-relaxed text-white">
                    “{activeReview.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                  <div>
                    <p className="font-display text-base font-semibold text-[#5fd8e0]">
                      {activeReview.author}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {activeReview.platform} · {activeReview.context}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Select customer review">
                      {TESTIMONIALS.map((review, idx) => (
                        <button
                          key={review.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIndex}
                          aria-label={`Review by ${review.author}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-200 ${
                            idx === activeIndex ? 'w-6 bg-[#1db5be]' : 'w-2 bg-white/30 hover:bg-white/55'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="ml-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous review"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-[#1db5be] hover:border-[#1db5be] hover:text-[#16272b] transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next review"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-[#1db5be] hover:border-[#1db5be] hover:text-[#16272b] transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
