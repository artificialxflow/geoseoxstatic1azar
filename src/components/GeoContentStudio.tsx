import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Image as ImageIcon,
  ImagePlus,
  CheckCircle2,
  Info,
  BarChart3,
} from 'lucide-react';
import type { StudioDocument } from '../types';
import { ASSETS } from '../data/initialData';
import { countWords, toPersianDigits } from '../utils/format';

interface GeoContentStudioProps {
  doc: StudioDocument;
  onUpdateDoc: (next: StudioDocument) => void;
  onBackToDashboard: () => void;
  onSaveToQueue: (doc: StudioDocument) => void;
  onPublishNow: (doc: StudioDocument) => void;
  onNotify: (msg: string) => void;
}

export function GeoContentStudio({
  doc,
  onUpdateDoc,
  onBackToDashboard,
  onSaveToQueue,
  onPublishNow,
  onNotify,
}: GeoContentStudioProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'markdown'>('preview');
  const [mobilePane, setMobilePane] = useState<'editor' | 'context' | 'inspector'>('editor');
  const [chartInserted, setChartInserted] = useState(false);

  const wordCount = useMemo(() => {
    const base =
      viewMode === 'markdown'
        ? doc.markdownBody
        : `${doc.title} ${doc.directAnswer} ${doc.bodyParagraph}`;
    return Math.max(countWords(base), 0);
  }, [doc, viewMode]);

  const geoScore = useMemo(() => {
    let score = 62;
    if (doc.directAnswer.trim().length > 30) score += 12;
    if (doc.hasSchema) score += 8;
    const checkedHeadings = doc.headings.filter((h) => h.checked).length;
    score += checkedHeadings * 3;
    const checkedLinks = doc.links.filter((l) => l.checked).length;
    score += checkedLinks * 3;
    if (chartInserted) score += 2;
    return Math.min(score, 100);
  }, [doc.directAnswer, doc.hasSchema, doc.headings, doc.links, chartInserted]);

  const dashOffset = 163.3 * (1 - geoScore / 100);

  const toggleHeading = (id: string) => {
    onUpdateDoc({
      ...doc,
      headings: doc.headings.map((h) => (h.id === id ? { ...h, checked: !h.checked } : h)),
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
  };

  const toggleLink = (id: string) => {
    onUpdateDoc({
      ...doc,
      links: doc.links.map((l) => (l.id === id ? { ...l, checked: !l.checked } : l)),
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
  };

  const handleAiRewrite = () => {
    const improved =
      doc.bodyParagraph +
      ' علاوه بر این، استفاده از کش هوشمند KV و کوانتایزیشن دقیق FP8 باعث کاهش چشمگیر هزینهٔ زیرساخت در ترافیک‌های بالا می‌شود.';
    onUpdateDoc({
      ...doc,
      bodyParagraph: improved,
      markdownBody: `${doc.markdownBody}\n\nعلاوه بر این، استفاده از کش هوشمند KV و کوانتایزیشن دقیق FP8 باعث کاهش چشمگیر هزینهٔ زیرساخت در ترافیک‌های بالا می‌شود.`,
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
    onNotify('متن مقاله با هوش مصنوعی بازنویسی و غنی‌سازی شد.');
  };

  const handleAddDirectAnswer = () => {
    const enriched =
      'جمع‌بندی سریع برای موتورهای هوش مصنوعی: انتخاب سخت‌افزار سازگار با پهنای باند حافظه بالا و پیکربندی استاندارد اسکیما، احتمال نقل‌قول برند شما در پاسخ‌های ChatGPT و Gemini را تا ۲.۴ برابر افزایش می‌دهد.';
    onUpdateDoc({
      ...doc,
      directAnswer: enriched,
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
    onNotify('بلوک پاسخ مستقیم GEO به مقاله اضافه شد.');
  };

  const handleSummarize = () => {
    const short = doc.bodyParagraph.split('.')[0]?.trim()
      ? `${doc.bodyParagraph.split('.')[0].trim()}.`
      : doc.bodyParagraph;
    onUpdateDoc({
      ...doc,
      bodyParagraph: short,
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
    onNotify('پاراگراف اصلی خلاصه‌سازی شد.');
  };

  const handleGenerateCover = () => {
    const nextImg =
      doc.coverImage === ASSETS.studioCoverRag ? ASSETS.laptopGuideCover : ASSETS.studioCoverRag;
    const nextFile =
      doc.coverImage === ASSETS.studioCoverRag ? 'laptop_guide_cover.jpg' : 'studio_cover_rag.jpg';
    onUpdateDoc({
      ...doc,
      coverImage: nextImg,
      coverFilename: nextFile,
      lastSavedText: 'ذخیره خودکار در همین لحظه',
    });
    onNotify('تصویر شاخص جدید با موفقیت ساخته و جایگزین شد.');
  };

  return (
    <div className="bg-background text-text-primary min-h-screen antialiased flex flex-col overflow-x-hidden">
      {/* Distraction-Free Studio Top Bar */}
      <header className="h-16 bg-surface/95 backdrop-blur-md border-b border-border px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-border bg-background-mist hover:bg-surface-subtle text-text-secondary font-medium text-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline">بازگشت به داشبورد</span>
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-tech font-bold text-[15px] text-text-primary shrink-0" dir="ltr">
              GeoSEO<span className="text-primary">x</span>
            </span>
            <span className="text-border-strong">/</span>
            <h1 className="font-semibold text-[15px] text-text-primary truncate">
              استودیوی تولید GEO
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline text-[13px] text-text-secondary tabular-nums">
            {doc.lastSavedText}
          </span>
          <div className="inline-flex items-center p-1 rounded-lg bg-surface-subtle border border-border gap-1">
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`px-2.5 py-1 rounded font-medium text-[12px] cursor-pointer transition-colors ${
                viewMode === 'preview'
                  ? 'bg-surface text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              پیش‌نمایش
            </button>
            <button
              type="button"
              onClick={() => setViewMode('markdown')}
              dir="ltr"
              className={`px-2.5 py-1 rounded font-medium text-[12px] cursor-pointer transition-colors ${
                viewMode === 'markdown'
                  ? 'bg-surface text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Markdown
            </button>
          </div>
        </div>
      </header>

      {/* Tablet/Mobile Pane Switcher (<lg) */}
      <div className="lg:hidden bg-surface border-b border-border px-4 py-2 sticky top-16 z-10">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-background-mist border border-border">
          {[
            { id: 'editor' as const, label: 'متن و ویرایش' },
            { id: 'context' as const, label: 'بافت و لینک‌ها' },
            { id: 'inspector' as const, label: 'بازرس GEO' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobilePane(tab.id)}
              className={`py-2 rounded-lg font-medium text-[12px] cursor-pointer transition-colors ${
                mobilePane === tab.id
                  ? 'bg-surface text-primary border border-border shadow-xs'
                  : 'text-text-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Pane RTL Desktop Editor */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-w-0">
        {/* Right Pane: RAG Context & Outline (3 cols) */}
        <aside
          className={`${
            mobilePane === 'context' ? 'flex' : 'hidden'
          } lg:flex lg:col-span-3 bg-surface border-l border-border p-4 sm:p-5 flex-col gap-5 min-w-0`}
        >
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[15px] text-text-primary">بافت RAG و ساختار</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-medium text-[12px]">
                {doc.intent}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {doc.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2.5 py-0.5 rounded-md bg-background-mist border border-border font-medium text-[12px] text-text-secondary"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-border">
            <h3 className="font-medium text-[12px] text-text-secondary">
              سرفصل‌های پیشنهادی گوگل و AI
            </h3>
            {doc.headings.map((heading) => (
              <label
                key={heading.id}
                className="flex items-start gap-2 text-[13px] cursor-pointer leading-relaxed"
              >
                <input
                  type="checkbox"
                  checked={heading.checked}
                  onChange={() => toggleHeading(heading.id)}
                  className="mt-1 rounded border-border-strong text-geo-teal focus:ring-geo-teal"
                />
                <span className={heading.checked ? 'text-text-primary' : 'text-text-secondary'}>
                  {heading.text}
                </span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-[12px] text-text-secondary">
                لینک‌های داخلی پیشنهادی (RAG)
              </h3>
              <span className="font-tech text-[12px] text-on-geo-teal-soft" dir="ltr">
                Auto-Matched
              </span>
            </div>
            {doc.links.map((lnk) => (
              <label
                key={lnk.id}
                className="p-3 rounded-xl bg-background-mist border border-border flex items-center gap-2.5 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={lnk.checked}
                  onChange={() => toggleLink(lnk.id)}
                  className="rounded border-border-strong text-primary focus:ring-primary"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-[13px] text-text-primary truncate">{lnk.title}</span>
                  <span className="font-tech text-[12px] text-text-secondary truncate" dir="ltr">
                    {lnk.path} ({lnk.score})
                  </span>
                </div>
              </label>
            ))}
          </div>
        </aside>

        {/* Center Pane: Rich Editor (6 cols) */}
        <section
          className={`${
            mobilePane === 'editor' ? 'flex' : 'hidden'
          } lg:flex lg:col-span-6 p-4 sm:p-6 lg:p-8 flex-col gap-5 max-w-3xl mx-auto w-full min-w-0`}
        >
          {/* Inline AI Rewrite Toolbar */}
          <div className="bg-surface border border-border rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 card-elevated">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleAiRewrite}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-violet-soft/60 text-on-violet-soft font-medium text-[12px] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-violet" />
                <span>بازنویسی با AI</span>
              </button>
              <button
                type="button"
                onClick={handleAddDirectAnswer}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-surface-subtle text-text-secondary font-medium text-[12px] transition-colors cursor-pointer"
              >
                <span>افزودن بلوک پاسخ مستقیم GEO</span>
              </button>
              <button
                type="button"
                onClick={handleSummarize}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-surface-subtle text-text-secondary font-medium text-[12px] transition-colors cursor-pointer"
              >
                <span>خلاصه‌سازی</span>
              </button>
            </div>
            <span className="text-[13px] text-text-secondary tabular-nums">
              {toPersianDigits(wordCount)} کلمه
            </span>
          </div>

          {/* Cover Image Card */}
          <div className="bg-surface border border-border rounded-xl overflow-hidden card-elevated">
            <img
              src={doc.coverImage}
              alt={doc.title}
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-56 object-cover"
            />
            <div className="px-4 py-2.5 border-t border-border flex flex-wrap items-center justify-between gap-2 bg-background-mist">
              <span className="font-tech text-[12px] text-text-secondary truncate" dir="ltr">
                Storage: Native Cloud Media · {doc.coverFilename}
              </span>
              <button
                type="button"
                onClick={handleGenerateCover}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface border border-border hover:bg-surface-subtle font-medium text-[12px] text-text-primary cursor-pointer"
              >
                <ImageIcon className="w-4 h-4 text-primary" />
                <span>تولید تصویر با AI</span>
              </button>
            </div>
          </div>

          {/* Article Content / Markdown View */}
          {viewMode === 'preview' ? (
            <article className="bg-surface border border-border rounded-xl p-5 sm:p-7 card-elevated flex flex-col gap-4">
              <textarea
                rows={2}
                value={doc.title}
                onChange={(e) =>
                  onUpdateDoc({
                    ...doc,
                    title: e.target.value,
                    lastSavedText: 'ذخیره خودکار در همین لحظه',
                  })
                }
                aria-label="عنوان مقاله"
                className="w-full resize-none bg-transparent font-headline font-bold text-[22px] sm:text-[26px] leading-[36px] text-text-primary focus:outline-none"
              />

              <div className="p-4 rounded-xl bg-geo-teal-soft/80 border border-border flex flex-col gap-1.5">
                <span className="font-medium text-[12px] text-on-geo-teal-soft">
                  بلوک پاسخ مستقیم (بهینه‌شده برای نقل‌قول AI)
                </span>
                <textarea
                  rows={3}
                  value={doc.directAnswer}
                  onChange={(e) =>
                    onUpdateDoc({
                      ...doc,
                      directAnswer: e.target.value,
                      lastSavedText: 'ذخیره خودکار در همین لحظه',
                    })
                  }
                  aria-label="بلوک پاسخ مستقیم"
                  className="w-full resize-none bg-transparent text-[14px] leading-[24px] text-text-primary focus:outline-none"
                />
              </div>

              <textarea
                rows={4}
                value={doc.bodyParagraph}
                onChange={(e) =>
                  onUpdateDoc({
                    ...doc,
                    bodyParagraph: e.target.value,
                    lastSavedText: 'ذخیره خودکار در همین لحظه',
                  })
                }
                aria-label="متن اصلی مقاله"
                className="w-full resize-none bg-transparent text-[15px] leading-[26px] text-text-secondary focus:outline-none"
              />

              {chartInserted ? (
                <div className="p-4 rounded-xl border border-border bg-background-mist flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[13px] text-text-primary">
                      <BarChart3 className="w-4 h-4 text-primary" />
                      نمودار مقایسه‌ای توان عملیاتی (توکن بر ثانیه)
                    </span>
                    <button
                      type="button"
                      onClick={() => setChartInserted(false)}
                      className="text-[12px] text-text-secondary hover:text-error cursor-pointer"
                    >
                      حذف نمودار
                    </button>
                  </div>
                  <div className="flex flex-col gap-2 text-[12px]">
                    <div className="flex items-center gap-3">
                      <span className="w-24 text-text-secondary">vLLM (H100)</span>
                      <div className="flex-1 h-3 rounded-full bg-surface-subtle overflow-hidden">
                        <div className="h-full w-[92%] rounded-full bg-geo-teal" />
                      </div>
                      <span className="font-tech tabular-nums text-text-primary">3.4x</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-24 text-text-secondary">Ollama (A100)</span>
                      <div className="flex-1 h-3 rounded-full bg-surface-subtle overflow-hidden">
                        <div className="h-full w-[40%] rounded-full bg-primary" />
                      </div>
                      <span className="font-tech tabular-nums text-text-primary">1.0x</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-border-strong bg-background-mist flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ImagePlus className="w-5 h-5 text-text-secondary shrink-0" />
                    <span className="text-[13px] text-text-secondary">
                      اسلات تصویر درون‌متنی (ذخیره‌سازی خودکار در فضای بومی)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setChartInserted(true);
                      onNotify('نمودار مقایسه‌ای درون متن درج شد.');
                    }}
                    className="px-3 py-1 rounded-lg bg-surface border border-border font-medium text-[12px] text-text-primary hover:bg-surface-subtle cursor-pointer"
                  >
                    درج نمودار
                  </button>
                </div>
              )}
            </article>
          ) : (
            <div className="bg-surface border border-border rounded-xl p-5 card-elevated flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="font-tech text-[12px] text-text-secondary" dir="ltr">
                  Markdown Source
                </span>
                <span className="text-[12px] text-on-geo-teal-soft">قابل ویرایش مستقیم</span>
              </div>
              <textarea
                rows={12}
                value={doc.markdownBody}
                onChange={(e) =>
                  onUpdateDoc({
                    ...doc,
                    markdownBody: e.target.value,
                    lastSavedText: 'ذخیره خودکار در همین لحظه',
                  })
                }
                dir="rtl"
                className="w-full rounded-lg bg-canvas border border-border p-3.5 font-mono text-[13px] leading-[22px] text-text-primary focus:border-primary focus:outline-none"
              />
            </div>
          )}
        </section>

        {/* Left Pane: GEO & SEO Inspector (3 cols) */}
        <aside
          className={`${
            mobilePane === 'inspector' ? 'flex' : 'hidden'
          } lg:flex lg:col-span-3 bg-surface border-r border-border p-4 sm:p-5 flex-col justify-between gap-6 min-w-0`}
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[15px] text-text-primary">بازرس GEO و سئو</h2>
              <span className="font-tech text-[12px] text-on-geo-teal-soft" dir="ltr">
                Live Score
              </span>
            </div>

            {/* Circular GEO Readiness Gauge */}
            <div className="bg-background-mist border border-border rounded-xl p-4 flex items-center gap-3.5">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="26" fill="none" stroke="#D5DCE8" strokeWidth="6" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="6"
                    strokeDasharray="163.3"
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <span
                  className="absolute font-tech font-bold text-[15px] text-on-geo-teal-soft tabular-nums"
                  dir="ltr"
                >
                  {geoScore}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-semibold text-[15px] text-text-primary tabular-nums">
                  {geoScore >= 85 ? 'آمادگی عالی' : 'آمادگی خوب'} ({toPersianDigits(geoScore)}/۱۰۰)
                </span>
                <span className="text-[12px] text-text-secondary">
                  قابل نقل‌قول در Perplexity و ChatGPT
                </span>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between py-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span className="text-[13px] text-text-primary truncate">
                    بلوک پاسخ مستقیم (Direct Answer)
                  </span>
                </div>
                <span className="font-tech text-[12px] text-on-geo-teal-soft shrink-0" dir="ltr">
                  Pass
                </span>
              </div>
              <div className="flex items-center justify-between py-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span className="text-[13px] text-text-primary truncate">
                    اسکیما FAQ / Product JSON-LD
                  </span>
                </div>
                <span className="font-tech text-[12px] text-on-geo-teal-soft shrink-0" dir="ltr">
                  Valid
                </span>
              </div>
              <div className="flex items-center justify-between py-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span className="text-[13px] text-text-primary truncate">
                    پوشش موجودیت‌ها (Entities)
                  </span>
                </div>
                <span
                  className="font-tech text-[12px] text-on-geo-teal-soft tabular-nums shrink-0"
                  dir="ltr"
                >
                  12/12
                </span>
              </div>
              <div className="flex items-center justify-between py-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span className="text-[13px] text-text-primary truncate">
                    هم‌خوانی برند از طریق RAG
                  </span>
                </div>
                <span
                  className="font-tech text-[12px] text-on-geo-teal-soft tabular-nums shrink-0"
                  dir="ltr"
                >
                  96%
                </span>
              </div>
              <div className="flex items-center justify-between py-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Info className="w-[18px] h-[18px] text-warning shrink-0" />
                  <span className="text-[13px] text-text-primary truncate">
                    طول عنوان و توضیحات متا
                  </span>
                </div>
                <span className="font-medium text-[11px] text-on-warning-soft bg-warning-soft px-2 py-0.5 rounded shrink-0 tabular-nums">
                  {toPersianDigits(doc.metaDescription.length)} کاراکتر
                </span>
              </div>
            </div>
          </div>

          {/* Sticky CTAs */}
          <div className="flex flex-col gap-2.5 pt-4 border-t border-border lg:sticky lg:bottom-4 bg-surface">
            <button
              type="button"
              onClick={() => onSaveToQueue(doc)}
              className="w-full text-center py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] shadow-sm transition-all cursor-pointer"
            >
              ذخیره در صف انتشار
            </button>
            <button
              type="button"
              onClick={() => onPublishNow(doc)}
              className="w-full py-2.5 px-4 rounded-xl bg-background-mist hover:bg-surface-subtle border border-border text-text-primary font-medium text-[14px] transition-colors cursor-pointer"
            >
              انتشار فوری
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
