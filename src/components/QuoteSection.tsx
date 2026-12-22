import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteContent';
import { Reveal } from './Reveal';

interface QuoteSectionProps {
  preselectedService: string;
}

interface QuoteFormState {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  postcode?: string;
}

export function QuoteSection({ preselectedService }: QuoteSectionProps) {
  const [form, setForm] = useState<QuoteFormState>({
    name: '',
    phone: '',
    email: '',
    postcode: '',
    service: preselectedService || SERVICES[0].title,
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(false);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.phone.trim() && !form.email.trim()) {
      next.phone = 'Provide a phone number or email address.';
      next.email = 'Provide an email address or phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.postcode.trim()) next.postcode = 'Please enter your town or postcode.';
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Quote Request: ${form.service} (${form.postcode})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nArea/Postcode: ${form.postcode}\nService: ${form.service}\n\nDetails:\n${form.details || 'Please get in touch with availability and an estimate.'}`
  )}`;

  return (
    <section id="quote" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-[#0f8089]">Get in Touch</p>
                <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-tight text-[#455459] [text-wrap:balance]">
                  Request a free, <span className="text-[#0f8089]">tailored cleaning estimate</span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5c6e73]">
                  Quotes depend on room sizes, fabric type, and level of soiling. Reach out with a
                  brief description and Jonathan will provide an honest upfront estimate before any
                  work begins.
                </p>

                <dl className="mt-8 space-y-5 border-t border-[#d6e2e4] pt-7 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1db5be]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#5c6e73]">Call or text</dt>
                      <dd className="mt-0.5">
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="font-display text-lg font-bold text-[#0f8089] hover:text-[#1db5be] tabular-nums"
                        >
                          {CONTACT_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1db5be]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#5c6e73]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={CONTACT_INFO.emailHref}
                          className="font-semibold text-[#455459] hover:text-[#0f8089]"
                        >
                          {CONTACT_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1db5be]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#5c6e73]">Location</dt>
                      <dd className="mt-0.5 text-[#455459]">
                        {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1db5be]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#5c6e73]">Opening hours</dt>
                      <dd className="mt-0.5 text-[#455459] tabular-nums">{CONTACT_INFO.hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#d6e2e4] pt-6">
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f8089] hover:text-[#1db5be]"
                >
                  <span>Follow Super Steam Clean on Facebook</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quote Request Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#d6e2e4] bg-[#f4f8f9] p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="animate-fade-up py-6">
                    <CheckCircle2 className="h-11 w-11 text-[#1db5be]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#455459]">
                      Thank you, <span className="text-[#0f8089]">{form.name}</span>
                    </h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#5c6e73]">
                      Your quote summary for{' '}
                      <strong className="text-[#455459]">{form.service}</strong> in{' '}
                      <strong className="text-[#455459]">{form.postcode}</strong> is ready. For the
                      fastest response, send it straight to Jonathan by email or call{' '}
                      <span className="tabular-nums font-semibold text-[#0f8089]">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                      .
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center rounded-lg bg-[#0f8089] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1db5be] hover:text-[#16272b] transition-colors min-h-[44px]"
                      >
                        Send via Email App
                      </a>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex items-center justify-center rounded-lg border border-[#5c6e73]/40 bg-white px-5 py-3 text-sm font-semibold text-[#455459] hover:border-[#1db5be] hover:text-[#0f8089] transition-colors tabular-nums min-h-[44px]"
                      >
                        Call {CONTACT_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: '',
                            phone: '',
                            email: '',
                            postcode: '',
                            service: SERVICES[0].title,
                            details: '',
                          });
                        }}
                        className="text-sm font-medium text-[#5c6e73] hover:text-[#0f8089] px-2 py-2"
                      >
                        Start another request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-medium text-[#455459]"
                        >
                          Full name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g. Sarah Patel"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#455459] placeholder:text-slate-400 focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 min-h-[44px] ${
                            errors.name ? 'border-red-600' : 'border-[#c6d6d9]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-postcode"
                          className="block text-sm font-medium text-[#455459]"
                        >
                          Town or postcode *
                        </label>
                        <input
                          id="quote-postcode"
                          type="text"
                          value={form.postcode}
                          onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                          placeholder="e.g. Halesowen, B63"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#455459] placeholder:text-slate-400 focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 min-h-[44px] ${
                            errors.postcode ? 'border-red-600' : 'border-[#c6d6d9]'
                          }`}
                        />
                        {errors.postcode && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.postcode}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-sm font-medium text-[#455459]"
                        >
                          Phone number
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="07xxx xxx xxx"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#455459] placeholder:text-slate-400 focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 min-h-[44px] tabular-nums ${
                            errors.phone ? 'border-red-600' : 'border-[#c6d6d9]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-sm font-medium text-[#455459]"
                        >
                          Email address
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.co.uk"
                          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#455459] placeholder:text-slate-400 focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 min-h-[44px] ${
                            errors.email ? 'border-red-600' : 'border-[#c6d6d9]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-sm font-medium text-[#455459]"
                      >
                        Service needed
                      </label>
                      <select
                        id="quote-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-[#c6d6d9] bg-white px-3.5 py-2.5 text-sm text-[#455459] focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 min-h-[44px]"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-details"
                        className="block text-sm font-medium text-[#455459]"
                      >
                        Rooms, fabrics, or stains to note
                      </label>
                      <textarea
                        id="quote-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        placeholder="e.g. Lounge carpet, stairs & landing, 3-seater fabric sofa, minor coffee spill near window..."
                        className="mt-1.5 w-full rounded-lg border border-[#c6d6d9] bg-white px-3.5 py-2.5 text-sm text-[#455459] placeholder:text-slate-400 focus:border-[#1db5be] focus:outline-none focus:ring-2 focus:ring-[#1db5be]/25 resize-y"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-lg bg-[#0f8089] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1db5be] hover:text-[#16272b] active:bg-[#0c6970] active:text-white transition-colors min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1db5be]"
                      >
                        Prepare Quote Request
                      </button>
                      <p className="text-xs text-[#5c6e73]">
                        Estimates confirmed before work begins.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
