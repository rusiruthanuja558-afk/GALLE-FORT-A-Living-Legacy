import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import {
  LOCATION_DETAILS,
  PHOTO_CREDITS,
  SECTION_LINKS,
  TRAVEL_TIPS,
  UI_COPY,
  WALKING_STOPS,
} from '../data/content';
import type { InquiryFormInput, InquiryValidationResult, Language } from '../types';
import { t, validateInquiry } from '../utils/heritage';

interface TourismAndContactProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

const INITIAL_FORM: InquiryFormInput = {
  name: '',
  email: '',
  topic: 'Heritage Walk & Planning',
  message: '',
};

const ERROR_TEXT: Record<
  'required' | 'email' | 'short',
  { en: string; si: string }
> = {
  required: { en: 'This field is required.', si: 'මෙම කොටස අනිවාර්ය වේ.' },
  email: {
    en: 'Please enter a valid email address.',
    si: 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.',
  },
  short: {
    en: 'Please write at least 12 characters.',
    si: 'කරුණාකර අවම වශයෙන් අකුරු 12 ක් ලියන්න.',
  },
};

export function TourismAndContact({ lang, onNavigate }: TourismAndContactProps) {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryValidationResult['errors']>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryFormInput | null>(null);
  const [showCredits, setShowCredits] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedInquiry(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedInquiry(null);
  };

  const creditsList = Object.values(PHOTO_CREDITS);

  return (
    <>
      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 11. TOURISM & TRAVEL INFORMATION */}
      <section
        id="tourism"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="arch-wall-texture pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.tourismKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.tourismHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.tourismLead, lang)}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TRAVEL_TIPS.map((tip) => (
              <article
                key={tip.id}
                className="reveal-section liquid-glass-card rounded-3xl p-6 sm:p-8"
              >
                <p className="text-xs text-[#38bdf8]">{t(tip.meta, lang)}</p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#f8fafc]">
                  {t(tip.title, lang)}
                </h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#cbd5e1]/88">
                  {t(tip.detail, lang)}
                </p>
              </article>
            ))}
          </div>

          {/* Suggested Heritage Walking Loop */}
          <div className="reveal-section liquid-glass mt-12 rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#e6d5b8]">
                  {lang === 'en' ? 'Suggested Walking Route' : 'යෝජිත පාගමන් මාර්ගය'}
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-[#f8fafc] sm:text-3xl">
                  {lang === 'en'
                    ? '2-Hour Coastal Heritage Loop'
                    : 'පැය 2 ක වෙරළබඩ උරුම ඇවිදින මාර්ගය'}
                </h3>
              </div>
              <p className="text-xs text-[#94a3b8] tabular-nums">
                {lang === 'en' ? '5 Stops · ~2.5 km on foot' : 'ස්ථාන 5 · කි.මී. 2.5 ක්'}
              </p>
            </div>

            <div className="mt-6 divide-y divide-white/8">
              {WALKING_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => onNavigate(stop.sectionId)}
                  className="group flex w-full flex-col gap-3 py-5 text-left transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:px-3 sm:rounded-xl"
                >
                  <div className="flex items-start gap-4 sm:items-center">
                    <span className="font-display text-2xl font-semibold text-[#e6d5b8] tabular-nums">
                      {stop.step}
                    </span>
                    <div>
                      <p className="font-display text-xl font-semibold text-[#f8fafc] group-hover:text-[#e6d5b8] transition-colors">
                        {t(stop.name, lang)}
                      </p>
                      <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#cbd5e1]/80 sm:text-sm">
                        {t(stop.note, lang)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pl-10 text-xs text-[#38bdf8] sm:pl-0 tabular-nums">
                    <span>{t(stop.duration, lang)}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-[1280px]" aria-hidden="true" />

      {/* 12. LOCATION & CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="reveal-section max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#e6d5b8] tabular-nums">
              {t(UI_COPY.contactKicker, lang)}
            </p>
            <h2 className="font-display mt-4 text-balance text-3xl font-semibold leading-tight text-[#f8fafc] sm:text-5xl">
              {t(UI_COPY.contactHeading, lang)}
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#cbd5e1]/85 sm:text-base">
              {t(UI_COPY.contactLead, lang)}
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Location Facts & Map Embed */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3 text-[#e6d5b8]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-[#f8fafc]">
                    {lang === 'en' ? 'Galle Fort, Sri Lanka' : 'ගාලු කොටුව, ශ්‍රී ලංකාව'}
                  </h3>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {LOCATION_DETAILS.map((item) => (
                    <div key={item.label.en} className="border-t border-white/10 pt-4">
                      <dt className="text-xs text-[#94a3b8]">{t(item.label, lang)}</dt>
                      <dd className="mt-1 text-sm font-medium text-[#f8fafc] tabular-nums">
                        {typeof item.value === 'string' ? item.value : t(item.value, lang)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 overflow-hidden rounded-2xl border border-white/12 bg-[#0b121c]">
                  <iframe
                    title="Galle Fort Sri Lanka location map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=80.2095%2C6.0215%2C80.2235%2C6.0315&layer=mapnik&marker=6.0260%2C80.2170"
                    className="h-56 w-full border-0 grayscale-[25%] contrast-[1.04]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <a
                  href="https://www.openstreetmap.org/?mlat=6.0260&mlon=80.2170#map=16/6.0260/80.2170"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#38bdf8] hover:underline"
                >
                  <span>
                    {lang === 'en'
                      ? 'Open full coordinates on OpenStreetMap'
                      : 'OpenStreetMap හි ස්ථානය බලන්න'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Visitor Inquiry Form */}
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 lg:col-span-6">
              {submittedInquiry ? (
                <div className="flex h-full flex-col items-start justify-center py-8">
                  <CheckCircle2 className="h-10 w-10 text-[#38bdf8]" aria-hidden="true" />
                  <h3 className="font-display mt-4 text-3xl font-semibold text-[#f8fafc]">
                    {lang === 'en' ? 'Inquiry Received' : 'ඔබගේ විමසීම ලැබුණි'}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#cbd5e1]/90">
                    {lang === 'en'
                      ? `Thank you, ${submittedInquiry.name}. Your note regarding "${submittedInquiry.topic}" has been prepared locally in this heritage guide preview.`
                      : `ස්තූතියි, ${submittedInquiry.name}. "${submittedInquiry.topic}" පිළිබඳ ඔබගේ පණිවිඩය මෙම උරුම මාර්ගෝපදේශය තුළ සාර්ථකව සටහන් විය.`}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 min-h-[44px] rounded-xl bg-[#f8fafc] px-5 text-sm font-semibold text-[#06090e] hover:bg-[#e6d5b8] transition-colors"
                  >
                    {t(UI_COPY.formReset, lang)}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-[#cbd5e1]"
                    >
                      {t(UI_COPY.formName, lang)}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, name: event.target.value }));
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-white/14 bg-black/35 px-4 text-sm text-[#f8fafc] outline-none transition-colors placeholder:text-[#64748b] focus:border-[#38bdf8]"
                      placeholder={lang === 'en' ? 'e.g. Kasun Perera' : 'උදා. කසුන් පෙරේරා'}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-300">
                        {t(ERROR_TEXT[errors.name], lang)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-[#cbd5e1]"
                    >
                      {t(UI_COPY.formEmail, lang)}
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, email: event.target.value }));
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-white/14 bg-black/35 px-4 text-sm text-[#f8fafc] outline-none transition-colors placeholder:text-[#64748b] focus:border-[#38bdf8]"
                      placeholder="name@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-300">
                        {t(ERROR_TEXT[errors.email], lang)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-medium text-[#cbd5e1]"
                    >
                      {t(UI_COPY.formTopic, lang)}
                    </label>
                    <select
                      id="inquiry-topic"
                      value={form.topic}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, topic: event.target.value }))
                      }
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-white/14 bg-[#0a121d] px-4 text-sm text-[#f8fafc] outline-none transition-colors focus:border-[#38bdf8]"
                    >
                      <option value="Heritage Walk & Planning">
                        {lang === 'en' ? 'Heritage Walk & Planning' : 'උරුම ගමන් සැලසුම් කිරීම'}
                      </option>
                      <option value="Photography & Licensing">
                        {lang === 'en' ? 'Photography & Licensing' : 'ඡායාරූප සහ බලපත්‍ර'}
                      </option>
                      <option value="Historical Research">
                        {lang === 'en' ? 'Historical Research' : 'ඓතිහාසික පර්යේෂණ'}
                      </option>
                      <option value="General Inquiry">
                        {lang === 'en' ? 'General Inquiry' : 'සාමාන්‍ය විමසීම්'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-medium text-[#cbd5e1]"
                    >
                      {t(UI_COPY.formMessage, lang)}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, message: event.target.value }));
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      className="mt-2 w-full rounded-xl border border-white/14 bg-black/35 px-4 py-3 text-sm text-[#f8fafc] outline-none transition-colors placeholder:text-[#64748b] focus:border-[#38bdf8]"
                      placeholder={
                        lang === 'en'
                          ? 'Share your question about visiting Galle Fort...'
                          : 'ගාලු කොටුව සංචාරය පිළිබඳ ඔබගේ විමසීම ලියන්න...'
                      }
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-300">
                        {t(ERROR_TEXT[errors.message], lang)}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#f8fafc] px-6 text-sm font-semibold text-[#06090e] transition-colors hover:bg-[#e6d5b8]"
                  >
                    {t(UI_COPY.formSubmit, lang)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Full 12-Section Index & Photography Attribution Drawer */}
      <footer className="border-t border-white/10 bg-[#04070b] py-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-10 lg:flex-row">
            <div className="max-w-sm">
              <p className="font-display text-3xl font-semibold text-[#f8fafc]">
                {t(UI_COPY.brand, lang)}
              </p>
              <p className="mt-2 text-sm text-[#e6d5b8]/85">
                {t(UI_COPY.heroSubtitleSi, lang)}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#94a3b8]">
                {t(UI_COPY.footerCopy, lang)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
              {SECTION_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(link.id);
                  }}
                  className="text-xs text-[#94a3b8] transition-colors hover:text-[#f8fafc]"
                >
                  <span className="mr-1.5 text-[#e6d5b8]/65 tabular-nums">{link.number}. </span>
                  {t(link.label, lang)}
                </a>
              ))}
            </div>
          </div>

          {/* Expandable Wikimedia Commons Attribution List */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => setShowCredits((prev) => !prev)}
              aria-expanded={showCredits}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#cbd5e1] transition-colors hover:text-white"
            >
              <span>
                {t(UI_COPY.creditsTitle, lang)} ({creditsList.length})
              </span>
              {showCredits ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {showCredits && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {creditsList.map((credit) => (
                  <a
                    key={credit.file}
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[11px] leading-relaxed text-[#94a3b8] transition-colors hover:border-white/20 hover:text-[#e2e8f0]"
                  >
                    <p className="truncate font-medium text-[#f1f5f9]">
                      {credit.commonsTitle.replace(/^File:/, '')}
                    </p>
                    <p className="mt-0.5 truncate">
                      {credit.author} · {credit.license}
                    </p>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
