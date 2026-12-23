import { useState } from 'react';
import {
  Network,
  RefreshCw,
  ChevronDown,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import type { RagIdea } from '../types';
import { toPersianDigits } from '../utils/format';

interface SiteStructureRagProps {
  pagesSynced: number;
  lastSyncTime: string;
  onSyncSite: () => void;
  ideas: RagIdea[];
  searchQuery: string;
  onGenerateFromIdea: (idea: RagIdea) => void;
}

interface SiteTreeCategory {
  id: string;
  title: string;
  badge: string;
  level: 'strong' | 'warning' | 'medium';
  children: Array<{
    label: string;
    note?: string;
    tone: 'teal' | 'warning';
  }>;
}

const SITE_TREE_DATA: SiteTreeCategory[] = [
  {
    id: 'cat-cloud',
    title: 'زیرساخت ابری و سرور',
    badge: 'پوشش قوی (۴۸ صفحه)',
    level: 'strong' as const,
    children: [
      { label: 'مقالهٔ ستونی: راهنمای سرور ابری ایران', tone: 'teal' as const },
      { label: 'گروه محصول: سرورهای مجازی NVMe', tone: 'teal' as const },
    ],
  },
  {
    id: 'cat-gpu',
    title: 'زیرساخت هوش مصنوعی و GPU',
    badge: 'شکاف محتوایی (۴ صفحه)',
    level: 'warning' as const,
    children: [
      {
        label: 'صفحهٔ محصول: سرور اختصاصی H100',
        note: 'نیاز به راهنمای مقایسه',
        tone: 'warning' as const,
      },
      {
        label: 'مقالهٔ پشتیبان برای استنتاج مدل‌های فارسی موجود نیست',
        tone: 'warning' as const,
      },
    ],
  },
  {
    id: 'cat-sec',
    title: 'امنیت شبکه و فایروال',
    badge: 'پوشش متوسط (۱۲ صفحه)',
    level: 'medium' as const,
    children: [
      { label: 'سرویس محافظت ضد DDoS لایه ۷', tone: 'teal' as const },
      { label: 'راهنمای پیکربندی WAF ابری', tone: 'warning' as const },
    ],
  },
];

export function SiteStructureRag({
  pagesSynced,
  lastSyncTime,
  onSyncSite,
  ideas,
  searchQuery,
  onGenerateFromIdea,
}: SiteStructureRagProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(['cat-cloud', 'cat-gpu']);
  const [syncing, setSyncing] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      onSyncSite();
      setSyncing(false);
    }, 650);
  };

  const q = searchQuery.trim().toLowerCase();
  const visibleIdeas = q
    ? ideas.filter(
        (idea) =>
          idea.title.toLowerCase().includes(q) ||
          idea.reason.toLowerCase().includes(q) ||
          idea.keywords.some((k) => k.toLowerCase().includes(q))
      )
    : ideas;

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* Top Status Banner */}
      <section className="header-mist bg-surface border border-border rounded-xl p-4 sm:p-5 card-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center shrink-0">
            <Network className="w-[22px] h-[22px]" />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[15px] text-text-primary tabular-nums">
                {toPersianDigits(pagesSynced)} صفحه و ۱۲ دسته‌بندی همگام‌شده
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-on-violet-soft font-medium text-[12px]">
                Google Search Console متصل
              </span>
            </div>
            <span className="text-[13px] text-text-secondary tabular-nums">
              آخرین تحلیل هوشمند ساختار سایت: {lastSyncTime}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSync}
          disabled={syncing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-70 text-on-primary shadow-sm transition-all shrink-0 font-medium text-[14px] cursor-pointer"
        >
          <RefreshCw className={`w-[18px] h-[18px] ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? 'در حال همگام‌سازی...' : 'همگام‌سازی مجدد سایت'}</span>
        </button>
      </section>

      {/* Split Layout: Site Tree (5 cols) + RAG Idea Generator (7 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 bg-surface border border-border rounded-xl p-4 sm:p-5 card-elevated flex flex-col gap-4 min-w-0">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h2 className="font-semibold text-[18px] text-text-primary">درخت ساختار سایت</h2>
            <span className="text-[13px] text-text-secondary">تحلیل پوشش محتوایی</span>
          </div>

          <div className="flex flex-col gap-3">
            {SITE_TREE_DATA.map((cat) => {
              const isOpen = expandedIds.includes(cat.id);
              const borderClass =
                cat.level === 'warning' ? 'border-warning' : 'border-border';
              const badgeClass =
                cat.level === 'strong'
                  ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                  : 'bg-warning-soft text-on-warning-soft';
              return (
                <div
                  key={cat.id}
                  className={`border ${borderClass} rounded-xl p-3.5 bg-background-mist flex flex-col gap-2.5`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(cat.id)}
                    className="flex flex-wrap items-center justify-between gap-2 w-full text-right cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-[18px] h-[18px] text-text-secondary shrink-0" />
                      ) : (
                        <ChevronLeft className="w-[18px] h-[18px] text-text-secondary shrink-0" />
                      )}
                      <span className="font-semibold text-[15px] text-text-primary truncate">
                        {cat.title}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] tabular-nums shrink-0 ${badgeClass}`}
                    >
                      {cat.badge}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className={`pr-4 flex flex-col gap-1.5 border-r-2 ${
                        cat.level === 'warning' ? 'border-warning/40' : 'border-geo-teal/40'
                      }`}
                    >
                      {cat.children.map((ch) => (
                        <div
                          key={ch.label}
                          className="flex flex-wrap items-center justify-between py-0.5 gap-2"
                        >
                          <span className="text-[13px] text-text-secondary">{ch.label}</span>
                          {ch.note ? (
                            <span className="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-medium text-[11px]">
                              {ch.note}
                            </span>
                          ) : (
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                ch.tone === 'teal' ? 'bg-geo-teal' : 'bg-warning'
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RAG Idea Generator */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-semibold text-[18px] text-text-primary">
                ایده‌های پیشنهادی هوشمند (RAG)
              </h2>
              <p className="text-[13px] text-text-secondary">
                استخراج‌شده از ساختار واقعی سایت با تضمین عدم تداخل موضوعی
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-violet-soft text-on-violet-soft font-medium text-[12px] tabular-nums">
              {toPersianDigits(visibleIdeas.length)} ایدهٔ پربازده
            </span>
          </div>

          {visibleIdeas.length === 0 ? (
            <div className="bg-surface border border-border rounded-xl p-8 text-center text-text-secondary text-[14px]">
              ایده‌ای مطابق جست‌وجوی «{searchQuery}» یافت نشد.
            </div>
          ) : (
            visibleIdeas.map((idea) => (
              <article
                key={idea.id}
                className="bg-surface border border-border rounded-xl p-5 card-elevated flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-[17px] text-text-primary leading-relaxed">
                    {idea.title}
                  </h3>
                  <span
                    className={`px-2.5 py-1 rounded-full font-medium text-[12px] shrink-0 ${
                      idea.intent === 'اطلاعاتی'
                        ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                        : 'bg-primary-soft text-on-primary-soft'
                    }`}
                  >
                    {idea.intent}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    <strong className="text-text-primary">چرا این ایده؟</strong> {idea.reason}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] tabular-nums">
                      شباهت با مقالات فعلی: {idea.similarity}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="font-medium text-[12px] text-text-secondary">
                      لینک‌های داخلی پیشنهادی از حافظهٔ سایت:
                    </span>
                    {idea.internalLinks.map((lnk) => (
                      <span
                        key={lnk}
                        className="font-tech text-[12px] px-2.5 py-0.5 rounded-md bg-background-mist border border-border text-text-secondary"
                        dir="ltr"
                      >
                        {lnk}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onGenerateFromIdea(idea)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] shadow-sm transition-all cursor-pointer"
                  >
                    <Sparkles className="w-[18px] h-[18px]" />
                    <span>تولید محتوا برای این ایده</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
