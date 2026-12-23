import { useState } from 'react';
import {
  Upload,
  Wand2,
  Network,
  Filter,
  TrendingUp,
  X,
} from 'lucide-react';
import type {
  CatalogProduct,
  GscOpportunity,
  KeywordIntent,
  KeywordItem,
} from '../types';
import { toPersianDigits } from '../utils/format';

interface KeywordsCatalogHubProps {
  keywords: KeywordItem[];
  gscOpportunities: GscOpportunity[];
  catalogProducts: CatalogProduct[];
  globalSearch: string;
  onToggleKeywordSelect: (id: string) => void;
  onToggleAllKeywords: (checked: boolean) => void;
  onExpandWithAI: () => void;
  onClusterSelected: () => void;
  onImportKeywords: (lines: string[]) => void;
  onOpenStudioWithTopic: (topicTitle: string) => void;
}

export function KeywordsCatalogHub({
  keywords,
  gscOpportunities,
  catalogProducts,
  globalSearch,
  onToggleKeywordSelect,
  onToggleAllKeywords,
  onExpandWithAI,
  onClusterSelected,
  onImportKeywords,
  onOpenStudioWithTopic,
}: KeywordsCatalogHubProps) {
  const [activeTab, setActiveTab] = useState<'blog' | 'gsc' | 'catalog'>('blog');
  const [intentFilter, setIntentFilter] = useState<'all' | KeywordIntent>('all');
  const [tableFilter, setTableFilter] = useState('');
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');

  const combinedSearch = (tableFilter || globalSearch).trim().toLowerCase();

  const filteredKeywords = keywords.filter((kw) => {
    const matchIntent = intentFilter === 'all' || kw.intent === intentFilter;
    const matchQ =
      !combinedSearch ||
      kw.keyword.toLowerCase().includes(combinedSearch) ||
      kw.category.toLowerCase().includes(combinedSearch);
    return matchIntent && matchQ;
  });

  const filteredProducts = catalogProducts.filter((prod) => {
    const matchIntent = intentFilter === 'all' || prod.intent === intentFilter;
    const matchQ =
      !combinedSearch ||
      prod.name.toLowerCase().includes(combinedSearch) ||
      prod.sku.toLowerCase().includes(combinedSearch) ||
      prod.category.toLowerCase().includes(combinedSearch);
    return matchIntent && matchQ;
  });

  const filteredGsc = gscOpportunities.filter(
    (g) => !combinedSearch || g.query.toLowerCase().includes(combinedSearch)
  );

  const allChecked =
    filteredKeywords.length > 0 && filteredKeywords.every((kw) => kw.selected);

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = importText
      .split(/\r?\n|,/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    onImportKeywords(lines);
    setImportText('');
    setShowImportModal(false);
  };

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* 3-Tab Segmented Switcher + Action Bar */}
      <section className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="نمای هاب"
          className="flex flex-wrap items-center p-1 rounded-xl bg-surface-subtle border border-border gap-1"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'blog'}
            type="button"
            onClick={() => setActiveTab('blog')}
            className={`px-3.5 py-2 rounded-lg font-medium text-[13px] transition-colors cursor-pointer ${
              activeTab === 'blog'
                ? 'bg-surface text-text-primary border border-border shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            کلیدواژه‌های وبلاگ
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'gsc'}
            type="button"
            onClick={() => setActiveTab('gsc')}
            className={`px-3.5 py-2 rounded-lg font-medium text-[13px] transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'gsc'
                ? 'bg-surface text-text-primary border border-border shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-violet shrink-0" />
            <span>داده‌های سرچ کنسول</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'catalog'}
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`px-3.5 py-2 rounded-lg font-medium text-[13px] transition-colors cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-surface text-text-primary border border-border shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            کاتالوگ فروشگاه (WooCommerce / Excel)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowImportModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-text-primary font-medium text-[13px] transition-colors card-elevated cursor-pointer"
          >
            <Upload className="w-[18px] h-[18px]" />
            <span>آپلود اکسل / CSV</span>
          </button>
          <button
            type="button"
            onClick={onExpandWithAI}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-text-primary font-medium text-[13px] transition-colors card-elevated cursor-pointer"
          >
            <Wand2 className="w-[18px] h-[18px] text-violet" />
            <span>گسترش با AI</span>
          </button>
          <button
            type="button"
            onClick={onClusterSelected}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary shadow-sm transition-all font-medium text-[13px] cursor-pointer"
          >
            <Network className="w-[18px] h-[18px]" />
            <span>خوشه‌بندی هوشمند با RAG</span>
          </button>
        </div>
      </section>

      {/* Intent Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-surface border border-border rounded-xl p-3.5 sm:p-4 card-elevated">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-[12px] text-text-secondary">فیلتر قصد جست‌وجو:</span>
          {[
            { id: 'all' as const, label: `همه (${toPersianDigits(keywords.length)})` },
            { id: 'اطلاعاتی' as const, label: 'اطلاعاتی' },
            { id: 'تجاری' as const, label: 'تجاری' },
            { id: 'تراکنشی' as const, label: 'تراکنشی' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setIntentFilter(pill.id)}
              className={`px-3 py-1 rounded-full font-medium text-[12px] cursor-pointer transition-colors ${
                intentFilter === pill.id
                  ? 'bg-primary-soft text-on-primary-soft'
                  : 'bg-background-mist text-text-secondary hover:text-text-primary'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Filter className="w-4 h-4 text-text-secondary absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={tableFilter}
            onChange={(e) => setTableFilter(e.target.value)}
            placeholder="فیلتر سریع در جدول..."
            className="w-full pr-9 pl-3 py-1.5 rounded-lg bg-background-mist border border-border text-[13px] text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
          />
        </div>
      </section>

      {/* PANEL 1: Blog Keywords */}
      {activeTab === 'blog' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden card-elevated">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead className="bg-background-mist border-b border-border">
                <tr>
                  <th className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={allChecked}
                      onChange={(e) => onToggleAllKeywords(e.target.checked)}
                      aria-label="انتخاب همه"
                      className="rounded border-border-strong text-primary focus:ring-primary"
                    />
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    کلیدواژه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    حجم جست‌وجو
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">سختی</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    قصد (Intent)
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    دستهٔ مرتبط سایت
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    وضعیت غنی‌سازی
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredKeywords.map((kw) => (
                  <tr
                    key={kw.id}
                    className={
                      kw.selected
                        ? 'bg-primary-soft/60'
                        : 'hover:bg-background-mist/60 transition-colors'
                    }
                  >
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={!!kw.selected}
                        onChange={() => onToggleKeywordSelect(kw.id)}
                        aria-label={`انتخاب ${kw.keyword}`}
                        className="rounded border-border-strong text-primary focus:ring-primary"
                      />
                    </td>
                    <td className="px-4 py-3.5 text-[14px] font-medium text-text-primary">
                      {kw.keyword}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-primary tabular-nums">
                      {kw.volumeDisplay}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] tabular-nums ${
                          kw.difficultyLevel === 'easy'
                            ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                            : kw.difficultyLevel === 'hard'
                              ? 'bg-error-soft text-on-error-soft'
                              : 'bg-warning-soft text-on-warning-soft'
                        }`}
                      >
                        {kw.difficultyLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                          kw.intent === 'اطلاعاتی'
                            ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                            : kw.intent === 'تراکنشی'
                              ? 'bg-primary-soft text-on-primary-soft'
                              : 'bg-surface border border-border text-on-primary-soft'
                        }`}
                      >
                        {kw.intent}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-secondary">{kw.category}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                          kw.statusLevel === 'pending'
                            ? 'bg-surface-subtle text-text-secondary'
                            : kw.statusLevel === 'warning'
                              ? 'bg-warning-soft text-on-warning-soft'
                              : 'bg-geo-teal-soft text-on-geo-teal-soft'
                        }`}
                      >
                        {kw.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 p-4 md:hidden">
            {filteredKeywords.map((kw) => (
              <div
                key={kw.id}
                className={`p-3.5 rounded-xl flex flex-col gap-2 border ${
                  kw.selected
                    ? 'bg-primary-soft/50 border-primary'
                    : 'bg-background-mist border-border'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface text-on-primary-soft font-medium text-[12px]">
                    {kw.intent}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                    {kw.status}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-text-primary">{kw.keyword}</div>
                <div className="flex items-center justify-between text-[12px] text-text-secondary pt-1 border-t border-border/60">
                  <span className="tabular-nums">حجم: {kw.volumeDisplay}</span>
                  <span className="tabular-nums">سختی: {kw.difficultyLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PANEL 2: GSC Opportunities */}
      {activeTab === 'gsc' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden card-elevated">
          <div className="px-4 sm:px-5 py-3.5 bg-violet-soft/50 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-violet" />
              <span className="font-semibold text-[15px] text-on-violet-soft">
                فرصت‌های طلایی Google Search Console (۲۸ روز اخیر)
              </span>
            </div>
            <span className="text-[13px] text-text-secondary">
              کلیدواژه‌هایی با نمایش بالا و رتبهٔ قابل ارتقا
            </span>
          </div>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead className="bg-background-mist border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    عبارت جست‌وجو
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    نمایش (Impressions)
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">کلیک</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    میانگین رتبه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    پیشنهاد هوشمند
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">اقدام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredGsc.map((item) => (
                  <tr key={item.id} className="hover:bg-background-mist/60">
                    <td className="px-4 py-3.5 text-[14px] font-medium text-text-primary">
                      {item.query}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-primary tabular-nums">
                      {item.impressions}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-primary tabular-nums">
                      {item.clicks}
                    </td>
                    <td
                      className="px-4 py-3.5 font-tech text-[13px] text-on-warning-soft tabular-nums"
                      dir="ltr"
                    >
                      {item.avgPosition}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                          item.suggestionLevel === 'violet'
                            ? 'bg-violet-soft text-on-violet-soft'
                            : 'bg-geo-teal-soft text-on-geo-teal-soft'
                        }`}
                      >
                        {item.suggestion}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenStudioWithTopic(item.query)}
                        className="text-primary hover:underline font-medium text-[13px] cursor-pointer"
                      >
                        تولید محتوای تقویتی
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 p-4 md:hidden">
            {filteredGsc.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-background-mist border border-border flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-on-violet-soft font-medium text-[12px]">
                    {item.suggestion}
                  </span>
                  <span className="font-tech text-[12px] text-on-warning-soft tabular-nums" dir="ltr">
                    Pos: {item.avgPosition}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-text-primary">{item.query}</div>
                <div className="flex items-center justify-between text-[12px] text-text-secondary pt-1 border-t border-border">
                  <span className="tabular-nums">
                    {item.impressions} نمایش · {item.clicks} کلیک
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenStudioWithTopic(item.query)}
                    className="text-primary font-medium cursor-pointer"
                  >
                    تولید محتوا
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PANEL 3: E-Commerce Catalog */}
      {activeTab === 'catalog' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden card-elevated">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead className="bg-background-mist border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    نام محصول / SKU
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    قیمت و موجودی
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">رقابت</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">قصد</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    دستهٔ فروشگاه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    وضعیت GEO
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-background-mist/60">
                    <td className="px-4 py-3.5">
                      <div className="text-[14px] font-medium text-text-primary">{prod.name}</div>
                      <div className="font-tech text-[12px] text-text-secondary" dir="ltr">
                        SKU: {prod.sku}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-primary tabular-nums">
                      {prod.priceStock}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                        {prod.competition}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-medium text-[12px]">
                        {prod.intent}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-secondary">{prod.category}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                          prod.geoStatus.includes('کامل')
                            ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                            : 'bg-warning-soft text-on-warning-soft'
                        }`}
                      >
                        {prod.geoStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 p-4 md:hidden">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="p-3.5 rounded-xl bg-background-mist border border-border flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tech text-[12px] text-text-secondary" dir="ltr">
                    {prod.sku}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                    {prod.geoStatus}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-text-primary">{prod.name}</div>
                <div className="text-[13px] text-text-secondary tabular-nums">
                  {prod.priceStock}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-text-primary/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleImportSubmit}
            className="bg-surface border border-border rounded-2xl p-5 w-full max-w-lg card-elevated-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-[16px] text-text-primary">
                ورود دسته‌ای کلیدواژه‌ها (اکسل / CSV)
              </h4>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="p-1 rounded-lg hover:bg-surface-subtle cursor-pointer"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
            <p className="text-[13px] text-text-secondary">
              هر کلیدواژه را در یک خط جدید یا با کاما وارد کنید تا به لیست اضافه و تحلیل شود.
            </p>
            <textarea
              rows={5}
              required
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={`مثلاً:\nخرید لپ‌تاپ برنامه‌نویسی\nبهترین مانیتور طراحی\nمقایسه سرور ابری ایرانی`}
              className="rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-[13px] text-text-primary focus:border-primary focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-secondary cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium cursor-pointer"
              >
                افزودن به جدول
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
