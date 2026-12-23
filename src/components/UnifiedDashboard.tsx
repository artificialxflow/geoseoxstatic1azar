import { useState } from 'react';
import {
  ShoppingBag,
  FileText,
  Building2,
  Sparkles,
  FolderPlus,
  Plus,
  FolderOpen,
  Folder,
  CheckCircle2,
  Pin,
  CornerDownLeft,
  X,
} from 'lucide-react';
import type {
  AppRoute,
  BrandBook,
  KeywordItem,
  TreeFolder,
  TreeSubFolder,
} from '../types';
import { ASSETS } from '../data/initialData';
import { toPersianDigits } from '../utils/format';

interface UnifiedDashboardProps {
  activeStep: number;
  onStepChange: (step: number) => void;
  siteType: string;
  onSiteTypeChange: (type: string) => void;
  brandBook: BrandBook;
  onUpdateBrandBook: (next: BrandBook) => void;
  keywords: KeywordItem[];
  folders: TreeFolder[];
  onAddFolder: (title: string) => void;
  onAddPillar: (folderId: string, subFolderId: string, title: string) => void;
  wpEndpoint: string;
  autoPublishActive: boolean;
  onToggleAutoPublish: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenStudioWithTopic: (topicTitle: string, coverImage?: string) => void;
  onNotify: (msg: string) => void;
}

const STEPS = [
  { num: 1, label: 'نوع سایت' },
  { num: 2, label: 'کتابچه برند' },
  { num: 3, label: 'کلیدواژه‌ها' },
  { num: 4, label: 'درخت موضوعی' },
  { num: 5, label: 'تولید و سئو' },
  { num: 6, label: 'اتصال و انتشار' },
];

export function UnifiedDashboard({
  activeStep,
  onStepChange,
  siteType,
  onSiteTypeChange,
  brandBook,
  onUpdateBrandBook,
  keywords,
  folders,
  onAddFolder,
  onAddPillar,
  wpEndpoint,
  autoPublishActive,
  onToggleAutoPublish,
  onNavigate,
  onOpenStudioWithTopic,
  onNotify,
}: UnifiedDashboardProps) {
  const [kwTab, setKwTab] = useState<'google' | 'manual' | 'gsc'>('google');
  const [selectedSubFolderId, setSelectedSubFolderId] = useState<string>('sf-student');
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [showPillarModal, setShowPillarModal] = useState(false);
  const [newPillarName, setNewPillarName] = useState('');
  const [generatingBrand, setGeneratingBrand] = useState(false);
  const [step5Cover, setStep5Cover] = useState(ASSETS.laptopGuideCover);
  const [step5SeoTitle, setStep5SeoTitle] = useState(
    'راهنمای خرید لپ‌تاپ دانشجویی ۱۴۰۵ | مقایسه بهترین مدل‌ها'
  );
  const [step5Slug, setStep5Slug] = useState('student-laptop-buying-guide');
  const [step5Meta, setStep5Meta] = useState(
    'معرفی و مقایسه بهترین لپ‌تاپ‌های دانشجویی اقتصادی و مهندسی با گارانتی معتبر در لپ‌تاپ‌مارکت.'
  );
  const [wpSiteUrl, setWpSiteUrl] = useState(`https://${wpEndpoint.split('/wp-json')[0]}`);
  const [wpUser, setWpUser] = useState('admin_market');
  const [apiEndpoint, setApiEndpoint] = useState('');
  const [apiKey, setApiKey] = useState('');

  const selectedFolderPair = (() => {
    for (const f of folders) {
      const sub = f.subFolders.find((s) => s.id === selectedSubFolderId);
      if (sub) return { folder: f, subFolder: sub };
    }
    const first = folders[0];
    return first && first.subFolders[0]
      ? { folder: first, subFolder: first.subFolders[0] }
      : null;
  })();

  const filteredKeywords = keywords.filter((k) => {
    if (kwTab === 'google') return k.source === 'google' || k.source === 'gsc';
    if (kwTab === 'manual') return k.source === 'manual' || k.source === 'google';
    return true;
  });

  const handleGenerateBrandBook = () => {
    setGeneratingBrand(true);
    setTimeout(() => {
      onUpdateBrandBook({
        ...brandBook,
        tone: 'حرفه‌ای، صمیمی، مقایسه‌محور و کاملاً قابل اعتماد',
        audience: 'دانشجویان، برنامه‌نویسان و خریداران ابزار دیجیتال با بودجه هوشمند',
        advantages: 'گارانتی ۱۸ ماهه معتبر، بررسی بی‌طرفانه، ارسال سریع و مشاوره رایگان',
        redLines: 'پرهیز از ادعای «ارزان‌ترین در ایران» یا مشخصات فنی تأییدنشده',
      });
      setGeneratingBrand(false);
      onNotify('کتابچه برند با موفقیت توسط هوش مصنوعی به‌روزرسانی شد.');
    }, 650);
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newFolderName.trim();
    if (!title) return;
    onAddFolder(title);
    setNewFolderName('');
    setShowFolderModal(false);
  };

  const handleCreatePillar = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newPillarName.trim();
    if (!title || !selectedFolderPair) return;
    onAddPillar(selectedFolderPair.folder.id, selectedFolderPair.subFolder.id, title);
    setNewPillarName('');
    setShowPillarModal(false);
  };

  const swapStep5Cover = () => {
    setStep5Cover((prev) =>
      prev === ASSETS.laptopGuideCover ? ASSETS.studioCoverRag : ASSETS.laptopGuideCover
    );
    onNotify('تصویر شاخص جدید با موفقیت جایگزین شد.');
  };

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* Clickable Non-Locking 6-Step Horizontal Stepper */}
      <section className="bg-surface border border-border rounded-2xl p-4 sm:p-5 card-elevated flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-[15px] sm:text-[18px] text-text-primary">
              مسیر ۶ مرحله‌ای تولید و انتشار
            </h2>
            <p className="text-[13px] text-text-secondary">
              هر زمان خواستید روی هر گام کلیک کنید تا بدون محدودیت ویرایش یا بررسی کنید.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
            گام {toPersianDigits(activeStep)} از ۶ فعال
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {STEPS.map((step) => {
            const isActive = step.num === activeStep;
            const isCompleted = step.num < activeStep;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => onStepChange(step.num)}
                className={`text-right p-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-2 border-primary bg-primary-soft/70'
                    : 'border border-border bg-canvas hover:border-primary'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full font-bold flex items-center justify-center text-[11px] shrink-0 ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : isCompleted
                        ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                        : 'bg-surface text-text-secondary border border-border'
                  }`}
                >
                  {toPersianDigits(step.num)}
                </span>
                <span
                  className={`font-medium text-[12px] truncate ${
                    isActive ? 'text-on-primary-soft' : 'text-text-primary'
                  }`}
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* STEP 1: Site Type */}
      {activeStep === 1 && (
        <section className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
          <div>
            <h3 className="font-headline font-bold text-[18px] text-text-primary">
              گام ۱: نوع سایت خود را انتخاب کنید
            </h3>
            <p className="text-[13px] text-text-secondary">
              ابزارها و پیشنهادها دقیقاً متناسب با نوع کسب‌وکار شما نمایش داده می‌شوند.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: 'فروشگاه اینترنتی',
                desc: 'مناسب فروشگاه‌ها مثل «لپ‌تاپ‌مارکت»؛ تمرکز روی دسته‌بندی محصول، مقایسه و راهنمای خرید.',
                icon: ShoppingBag,
                iconBg: 'bg-primary text-on-primary',
              },
              {
                label: 'وبلاگ و سایت محتوایی',
                desc: 'مناسب مجله‌های راهنمای خرید و فناوری؛ تمرکز روی مقالات ستونی و پاسخ مستقیم.',
                icon: FileText,
                iconBg: 'bg-geo-teal-soft text-on-geo-teal-soft',
              },
              {
                label: 'سایت شرکتی و خدماتی',
                desc: 'مناسب معرفی خدمات، نمونه‌کار و جذب مشتریان سازمانی از جست‌وجو.',
                icon: Building2,
                iconBg: 'bg-violet-soft text-violet',
              },
            ].map((item) => {
              const Icon = item.icon;
              const selected = siteType === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSiteTypeChange(item.label)}
                  className={`text-right p-5 rounded-2xl flex flex-col gap-3 transition-all cursor-pointer ${
                    selected
                      ? 'border-2 border-primary bg-primary-soft/50'
                      : 'border border-border bg-canvas hover:border-primary'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="font-semibold text-[18px] text-text-primary">{item.label}</span>
                  <span className="text-[13px] text-text-secondary leading-relaxed">{item.desc}</span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onStepChange(2)}
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] cursor-pointer transition-colors"
            >
              ادامه به کتابچه برند
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: Business Intro & Brand Book */}
      {activeStep === 2 && (
        <section className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-headline font-bold text-[18px] text-text-primary">
                گام ۲: معرفی کسب‌وکار و کتابچه برند (Brand Book)
              </h3>
              <p className="text-[13px] text-text-secondary">
                اطلاعات پایه سایت را وارد کنید تا هوش مصنوعی لحن و استاندارد نگارش برندتان را بسازد.
              </p>
            </div>
            <button
              type="button"
              disabled={generatingBrand}
              onClick={handleGenerateBrandBook}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-on-primary font-medium text-[13px] cursor-pointer transition-colors"
            >
              <Sparkles className="w-[18px] h-[18px]" />
              <span>
                {generatingBrand
                  ? 'در حال تحلیل و نگارش...'
                  : 'ساخت خودکار کتابچه برند با هوش مصنوعی'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[13px] text-text-primary">نام و آدرس سایت</span>
                <input
                  type="text"
                  value={brandBook.siteName}
                  onChange={(e) =>
                    onUpdateBrandBook({ ...brandBook, siteName: e.target.value })
                  }
                  className="rounded-xl border border-border bg-canvas px-3 py-2 text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[13px] text-text-primary">
                  توضیح کوتاه معرفی کسب‌وکار
                </span>
                <textarea
                  rows={4}
                  value={brandBook.siteDescription}
                  onChange={(e) =>
                    onUpdateBrandBook({ ...brandBook, siteDescription: e.target.value })
                  }
                  className="rounded-xl border border-border bg-canvas px-3 py-2 text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="lg:col-span-7 bg-canvas border border-border rounded-2xl p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[15px] text-text-primary">
                  کتابچه برند (Brand Book) — قابل ویرایش
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                  آماده و فعال
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                <label className="bg-surface border border-border rounded-xl p-3 flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">لحن برند</span>
                  <input
                    type="text"
                    value={brandBook.tone}
                    onChange={(e) =>
                      onUpdateBrandBook({ ...brandBook, tone: e.target.value })
                    }
                    className="bg-transparent text-text-primary font-medium focus:outline-none"
                  />
                </label>
                <label className="bg-surface border border-border rounded-xl p-3 flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">مخاطب هدف</span>
                  <input
                    type="text"
                    value={brandBook.audience}
                    onChange={(e) =>
                      onUpdateBrandBook({ ...brandBook, audience: e.target.value })
                    }
                    className="bg-transparent text-text-primary font-medium focus:outline-none"
                  />
                </label>
                <label className="bg-surface border border-border rounded-xl p-3 flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">مزایای رقابتی</span>
                  <input
                    type="text"
                    value={brandBook.advantages}
                    onChange={(e) =>
                      onUpdateBrandBook({ ...brandBook, advantages: e.target.value })
                    }
                    className="bg-transparent text-text-primary font-medium focus:outline-none"
                  />
                </label>
                <label className="bg-surface border border-border rounded-xl p-3 flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">خط قرمزها</span>
                  <input
                    type="text"
                    value={brandBook.redLines}
                    onChange={(e) =>
                      onUpdateBrandBook({ ...brandBook, redLines: e.target.value })
                    }
                    className="bg-transparent text-text-primary font-medium focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onStepChange(3)}
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] cursor-pointer transition-colors"
            >
              ادامه به کلیدواژه‌ها
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: Keywords */}
      {activeStep === 3 && (
        <section className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-headline font-bold text-[18px] text-text-primary">
                گام ۳: انتخاب و مدیریت کلیدواژه‌ها
              </h3>
              <p className="text-[13px] text-text-secondary">
                منبع کلیدواژه‌ها را انتخاب کنید تا برای ساختار درختی دسته‌بندی شوند.
              </p>
            </div>
            <div className="flex flex-wrap p-1 rounded-xl bg-canvas border border-border gap-1">
              {[
                { id: 'google' as const, label: 'پیشنهاد هوشمند بر اساس گوگل' },
                { id: 'manual' as const, label: 'وارد کردن دستی یا اکسل' },
                { id: 'gsc' as const, label: 'دریافت از سرچ کنسول گوگل (GSC)' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setKwTab(t.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium text-[12px] cursor-pointer transition-colors ${
                    kwTab === t.id
                      ? 'bg-surface text-primary border border-border'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto border border-border rounded-xl">
            <table className="w-full text-right border-collapse">
              <thead className="bg-canvas border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    کلیدواژه هدف
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    جست‌وجوی ماهانه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    پوشه پیشنهادی
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredKeywords.slice(0, 5).map((kw) => (
                  <tr key={kw.id} className="hover:bg-canvas/60">
                    <td className="px-4 py-3 text-[14px] font-medium text-text-primary">
                      {kw.keyword}
                    </td>
                    <td className="px-4 py-3 text-[13px] tabular-nums text-text-primary">
                      {kw.volumeDisplay}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-text-secondary">{kw.category}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                          kw.statusLevel === 'warning' || kw.statusLevel === 'pending'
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

          <div className="flex flex-col gap-3 md:hidden">
            {filteredKeywords.slice(0, 4).map((kw) => (
              <div
                key={kw.id}
                className="p-3.5 rounded-xl bg-canvas border border-border flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[14px] text-text-primary">{kw.keyword}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] shrink-0 ${
                      kw.statusLevel === 'warning' || kw.statusLevel === 'pending'
                        ? 'bg-warning-soft text-on-warning-soft'
                        : 'bg-geo-teal-soft text-on-geo-teal-soft'
                    }`}
                  >
                    {kw.status}
                  </span>
                </div>
                <span className="text-[12px] text-text-secondary tabular-nums">
                  {kw.volumeDisplay} جست‌وجو · {kw.category}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="px-4 py-2 rounded-xl border border-border bg-canvas hover:bg-surface-subtle text-text-primary font-medium text-[13px] cursor-pointer"
            >
              باز کردن هاب کامل کلیدواژه‌ها و کاتالوگ
            </button>
            <button
              type="button"
              onClick={() => onStepChange(4)}
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] cursor-pointer transition-colors"
            >
              مشاهده درخت موضوعی و پوشه‌ها
            </button>
          </div>
        </section>
      )}

      {/* STEP 4: Pillar & Cluster Tree (Default Active) */}
      {activeStep === 4 && (
        <section className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-headline font-bold text-[18px] text-text-primary">
                گام ۴: درخت موضوعی و فولدر‌بندی (Pillar &amp; Cluster Tree)
              </h3>
              <p className="text-[13px] text-text-secondary">
                نتایج گوگل به‌صورت خودکار در پوشه‌ها و زیرمجموعه‌ها چیده شده‌اند. می‌توانید پوشه یا
                محتوای ستونی (Pillar) جدید اضافه کنید.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFolderModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-canvas hover:bg-surface-subtle font-medium text-[13px] text-text-primary cursor-pointer"
              >
                <FolderPlus className="w-[18px] h-[18px] text-primary" />
                <span>افزودن پوشه جدید</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPillarModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[13px] cursor-pointer"
              >
                <Plus className="w-[18px] h-[18px]" />
                <span>افزودن محتوای ستونی (Pillar)</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 flex flex-col gap-3">
              {folders.map((folder) => (
                <div
                  key={folder.id}
                  className="border border-border rounded-2xl p-4 bg-canvas flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-semibold text-[15px] text-text-primary">
                        {folder.title}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                        folder.coverageLevel === 'strong'
                          ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                          : 'bg-warning-soft text-on-warning-soft'
                      }`}
                    >
                      {folder.coverageLabel}
                    </span>
                  </div>

                  <div className="pr-4 border-r-2 border-primary/30 flex flex-col gap-2.5">
                    {folder.subFolders.map((sub: TreeSubFolder) => {
                      const isSelected = selectedFolderPair?.subFolder.id === sub.id;
                      return (
                        <div
                          key={sub.id}
                          onClick={() => setSelectedSubFolderId(sub.id)}
                          className={`bg-surface rounded-xl p-3.5 flex flex-col gap-2 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-2 border-primary'
                              : sub.status === 'needs-content'
                                ? 'border border-warning'
                                : 'border border-border hover:border-border-strong'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <Folder
                                className={`w-[18px] h-[18px] shrink-0 ${
                                  sub.status === 'completed' ? 'text-geo-teal' : 'text-warning'
                                }`}
                              />
                              <span className="font-semibold text-[14px] text-text-primary">
                                {sub.title}
                              </span>
                            </div>
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                                sub.status === 'completed'
                                  ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                                  : 'bg-warning-soft text-on-warning-soft'
                              }`}
                            >
                              {sub.status === 'completed' ? 'تکمیل‌شده' : 'نیاز به تولید محتوا'}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1.5 pr-4 text-[13px]">
                            {sub.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-2 py-1 border-b border-border/50 last:border-b-0"
                              >
                                <span
                                  className={`flex items-center gap-1.5 ${
                                    item.type === 'pillar'
                                      ? 'font-medium text-text-primary'
                                      : 'text-text-secondary'
                                  }`}
                                >
                                  {item.type === 'pillar' ? (
                                    <Pin className="w-3.5 h-3.5 text-primary shrink-0" />
                                  ) : (
                                    <CornerDownLeft className="w-3.5 h-3.5 text-text-muted shrink-0" />
                                  )}
                                  <span>
                                    {item.type === 'pillar'
                                      ? 'محتوای ستونی (Pillar): '
                                      : 'خوشه موضوعی (Cluster): '}
                                    {item.title}
                                  </span>
                                </span>
                                {item.status === 'published' ? (
                                  <span className="text-on-geo-teal-soft font-medium text-[12px]">
                                    منتشرشده
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenStudioWithTopic(item.title, ASSETS.laptopGuideCover);
                                    }}
                                    className="text-primary font-medium text-[12px] hover:underline cursor-pointer"
                                  >
                                    {item.type === 'pillar' ? 'ویرایش' : 'تولید محتوا'}
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Folder Inspector */}
            {selectedFolderPair && (
              <div className="lg:col-span-5 bg-canvas border border-border rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <h4 className="font-semibold text-[15px] text-text-primary">
                    جزئیات پوشه انتخاب‌شده
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-on-violet-soft font-medium text-[12px]">
                    خوشه‌بندی گوگل
                  </span>
                </div>
                <div className="flex flex-col gap-2 text-[13px] text-text-secondary">
                  <div className="flex justify-between gap-2">
                    <span>مسیر پوشه:</span>
                    <span className="font-semibold text-text-primary text-left">
                      {selectedFolderPair.subFolder.title.replace('زیرمجموعه: ', '')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>تعداد کلیدواژه‌های هم‌گروه:</span>
                    <span className="font-semibold text-text-primary tabular-nums">
                      {toPersianDigits(selectedFolderPair.subFolder.keywordsCount)} عبارت مرتبط
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>لینک داخلی بین مقالات پوشه:</span>
                    <span className="font-semibold text-on-geo-teal-soft">متصل و بدون تداخل</span>
                  </div>
                </div>
                <p className="text-[13px] text-text-secondary bg-surface border border-border rounded-xl p-3 leading-relaxed">
                  {selectedFolderPair.subFolder.summary}
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onStepChange(5)}
                    className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] cursor-pointer transition-colors"
                  >
                    ورود به ویرایشگر محتوا (گام ۵)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenStudioWithTopic(
                        selectedFolderPair.subFolder.items[0]?.title ||
                          selectedFolderPair.subFolder.title,
                        ASSETS.laptopGuideCover
                      )
                    }
                    className="w-full py-2 rounded-xl border border-border bg-surface hover:bg-surface-subtle text-text-primary font-medium text-[13px] cursor-pointer transition-colors"
                  >
                    باز کردن در استودیوی تمام‌صفحه GEO
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* STEP 5: Content Production & SEO Settings */}
      {activeStep === 5 && (
        <section className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
            <div className="flex flex-col gap-1">
              <span className="font-medium text-[12px] text-primary">
                مسیر پوشه: لپ‌تاپ &gt; لپ‌تاپ دانشجویی &gt; راهنمای خرید ۱۴۰۵
              </span>
              <h3 className="font-headline font-bold text-[18px] text-text-primary">
                گام ۵: تولید محتوا و تنظیمات سئو
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenStudioWithTopic(
                    'راهنمای خرید بهترین لپ‌تاپ دانشجویی در سال ۱۴۰۵',
                    step5Cover
                  )
                }
                className="px-4 py-2 rounded-xl border border-border bg-canvas hover:bg-surface-subtle text-text-primary font-medium text-[13px] cursor-pointer"
              >
                ویرایش در استودیوی GEO
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotify('تنظیمات سئو ذخیره شد.');
                  onStepChange(6);
                }}
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[13px] cursor-pointer"
              >
                ذخیره و ادامه به انتشار
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="border border-border rounded-2xl overflow-hidden bg-canvas">
                <img
                  src={step5Cover}
                  alt="تصویر شاخص راهنمای خرید لپ‌تاپ دانشجویی"
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-cover"
                />
                <div className="px-4 py-2.5 bg-surface border-t border-border flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] text-text-secondary">
                    تصویر شاخص مقاله (آماده برای انتشار)
                  </span>
                  <button
                    type="button"
                    onClick={swapStep5Cover}
                    className="px-3 py-1 rounded-lg border border-border bg-canvas hover:bg-surface-subtle font-medium text-[12px] text-text-primary cursor-pointer"
                  >
                    ساخت تصویر جدید با هوش مصنوعی
                  </button>
                </div>
              </div>

              <div className="border border-border rounded-2xl p-4 sm:p-5 bg-canvas flex flex-col gap-3">
                <h4 className="font-headline font-bold text-[18px] text-text-primary">
                  راهنمای خرید بهترین لپ‌تاپ دانشجویی در سال ۱۴۰۵
                </h4>
                <div className="p-3.5 rounded-xl bg-geo-teal-soft/80 border border-border flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-on-geo-teal-soft">
                    پاسخ مستقیم کوتاه (برای دیده‌شدن در هوش مصنوعی)
                  </span>
                  <p className="text-[13px] text-text-primary leading-relaxed">
                    برای کارهای دانشجویی، مدل‌های سری IdeaPad لنوو و VivoBook ایسوس با پردازنده Core
                    i5 یا Ryzen 5 و رم ۱۶ گیگابایت بهترین تعادل قیمت و شارژدهی را دارند.
                  </p>
                </div>
                <p className="text-[14px] text-text-secondary leading-relaxed">
                  هنگام خرید لپ‌تاپ دانشجویی، وزن سبک (زیر ۱.۷ کیلوگرم) و باتری با شارژدهی بالای ۸
                  ساعت اهمیت زیادی دارد. همچنین می‌توانید{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('site-rag')}
                    className="text-primary underline cursor-pointer"
                  >
                    مقایسه لپ‌تاپ ایسوس و لنوو
                  </button>{' '}
                  را برای انتخاب دقیق‌تر ببینید.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-canvas border border-border rounded-2xl p-4 flex flex-col gap-3">
                <h4 className="font-semibold text-[15px] text-text-primary">تنظیمات سئو</h4>
                <label className="flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">عنوان سئو</span>
                  <input
                    type="text"
                    value={step5SeoTitle}
                    onChange={(e) => setStep5SeoTitle(e.target.value)}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] text-text-primary focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">
                    آدرس کوتاه (Slug)
                  </span>
                  <input
                    type="text"
                    value={step5Slug}
                    onChange={(e) => setStep5Slug(e.target.value)}
                    dir="ltr"
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] text-text-primary font-tech focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-medium text-[12px] text-text-secondary">توضیحات متا</span>
                  <textarea
                    rows={3}
                    value={step5Meta}
                    onChange={(e) => setStep5Meta(e.target.value)}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] text-text-primary focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="bg-canvas border border-border rounded-2xl p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-[15px] text-text-primary">
                    چک‌لیست دیده‌شدن در هوش مصنوعی
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                    ۹۳ از ۱۰۰
                  </span>
                </div>
                {[
                  'پاسخ مستقیم کوتاه',
                  'سؤالات متداول',
                  'لینک داخلی به پوشهٔ هم‌خانواده',
                  'ساختار استاندارد',
                ].map((label) => (
                  <div key={label} className="flex items-center gap-2 text-[13px] text-text-primary">
                    <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STEP 6: Site Connection, Scheduling & Performance Feedback */}
      {activeStep === 6 && (
        <section className="flex flex-col gap-5">
          <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-5">
            <div>
              <h3 className="font-headline font-bold text-[18px] text-text-primary">
                گام ۶: اتصال سایت، انتشار و بازخورد
              </h3>
              <p className="text-[13px] text-text-secondary">
                روش اتصال به سایت خود را مشخص کنید و برنامه زمان‌بندی و ارسال را تنظیم نمایید.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border-2 border-primary bg-primary-soft/40 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[15px] text-text-primary">
                    وردپرس / ووکامرس
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                    متصل
                  </span>
                </div>
                <input
                  type="text"
                  value={wpSiteUrl}
                  onChange={(e) => setWpSiteUrl(e.target.value)}
                  dir="ltr"
                  aria-label="آدرس سایت"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] font-tech text-text-primary"
                />
                <input
                  type="text"
                  value={wpUser}
                  onChange={(e) => setWpUser(e.target.value)}
                  dir="ltr"
                  aria-label="نام کاربری"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] font-tech text-text-primary"
                />
                <input
                  type="password"
                  defaultValue="••••••••••••"
                  aria-label="رمز برنامه"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] text-text-primary"
                />
              </div>

              <div className="p-4 rounded-2xl border border-border bg-canvas flex flex-col gap-3">
                <span className="font-semibold text-[15px] text-text-primary">
                  سایت اختصاصی (رابط API)
                </span>
                <input
                  type="text"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  placeholder="آدرس ارسال (Endpoint)"
                  dir="ltr"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] font-tech text-text-primary"
                />
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="کلید امنیتی"
                  dir="ltr"
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] font-tech text-text-primary"
                />
                <span className="text-[12px] text-text-secondary">
                  ارسال خودکار متن، تصویر شاخص و تنظیمات سئو در یک بستهٔ استاندارد.
                </span>
              </div>

              <div className="p-4 rounded-2xl border border-border bg-canvas flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-semibold text-[15px] text-text-primary">
                    ساختار آماده برای هوش مصنوعی
                  </span>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    هنوز سایتتان را نساخته‌اید؟ راهنما و قالب استاندارد ما را برای راه‌اندازی سریع
                    دریافت کنید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-center py-2 rounded-xl border border-border bg-surface hover:bg-surface-subtle font-medium text-[12px] text-primary cursor-pointer"
                >
                  دریافت راهنما و سفارش سایت
                </button>
              </div>
            </div>

            <div className="bg-canvas border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-[14px] text-text-primary">
                  برنامه زمان‌بندی و ارسال:
                </span>
                <span className="px-3 py-1 rounded-lg bg-surface border border-border text-[13px] text-text-primary tabular-nums">
                  روزانه ساعت ۰۹:۰۰
                </span>
                <span className="px-3 py-1 rounded-lg bg-surface border border-border text-[13px] text-text-primary tabular-nums">
                  ساعت ۱۴:۰۰
                </span>
                <span className="px-3 py-1 rounded-lg bg-surface border border-border text-[13px] text-text-primary tabular-nums">
                  ساعت ۲۰:۰۰
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleAutoPublish}
                className={`px-4 py-2 rounded-xl font-medium text-[13px] cursor-pointer transition-colors ${
                  autoPublishActive
                    ? 'bg-geo-teal text-white'
                    : 'bg-primary hover:bg-primary-hover text-on-primary'
                }`}
              >
                {autoPublishActive ? 'ارسال خودکار فعال است ✓' : 'فعال‌سازی ارسال خودکار'}
              </button>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-[18px] text-text-primary">
                  بازخورد و عملکرد پوشه‌های منتشرشده
                </h3>
                <p className="text-[13px] text-text-secondary">
                  متصل به سرچ کنسول گوگل (Google Search Console) — آمار ۳۰ روز اخیر
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                رشد مثبت +۲۴٪
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
                <span className="font-medium text-[12px] text-text-secondary">
                  تعداد نمایش در گوگل
                </span>
                <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
                  ۴۲,۸۰۰
                </span>
                <span className="text-[13px] text-on-geo-teal-soft">
                  پوشه لپ‌تاپ دانشجویی: ۱۸,۴۰۰
                </span>
              </div>
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
                <span className="font-medium text-[12px] text-text-secondary">
                  کلیک واقعی کاربران
                </span>
                <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
                  ۳,۱۴۰
                </span>
                <span className="text-[13px] text-on-geo-teal-soft">نرخ کلیک: ۷.۳٪</span>
              </div>
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
                <span className="font-medium text-[12px] text-text-secondary">
                  میانگین رتبه در نتایج
                </span>
                <span className="font-headline font-bold text-[22px] text-primary tabular-nums">
                  ۴.۲
                </span>
                <span className="text-[13px] text-text-secondary">
                  بهبود ۳ پله‌ای نسبت به ماه قبل
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modal: Add Folder */}
      {showFolderModal && (
        <div className="fixed inset-0 z-50 bg-text-primary/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateFolder}
            className="bg-surface border border-border rounded-2xl p-5 w-full max-w-md card-elevated-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-[16px] text-text-primary">افزودن پوشه موضوعی جدید</h4>
              <button
                type="button"
                onClick={() => setShowFolderModal(false)}
                className="p-1 rounded-lg hover:bg-surface-subtle cursor-pointer"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
            <input
              type="text"
              autoFocus
              required
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="مثلاً: لوازم جانبی و مانیتور"
              className="rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-[14px] text-text-primary focus:border-primary focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowFolderModal(false)}
                className="px-4 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-secondary cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium cursor-pointer"
              >
                ایجاد پوشه
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Pillar */}
      {showPillarModal && (
        <div className="fixed inset-0 z-50 bg-text-primary/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreatePillar}
            className="bg-surface border border-border rounded-2xl p-5 w-full max-w-md card-elevated-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-[16px] text-text-primary">
                افزودن محتوای ستونی (Pillar)
              </h4>
              <button
                type="button"
                onClick={() => setShowPillarModal(false)}
                className="p-1 rounded-lg hover:bg-surface-subtle cursor-pointer"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
            <p className="text-[12px] text-text-secondary">
              پوشه مقصد: {selectedFolderPair?.subFolder.title}
            </p>
            <input
              type="text"
              autoFocus
              required
              value={newPillarName}
              onChange={(e) => setNewPillarName(e.target.value)}
              placeholder="عنوان مقاله ستونی..."
              className="rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-[14px] text-text-primary focus:border-primary focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPillarModal(false)}
                className="px-4 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-secondary cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium cursor-pointer"
              >
                افزودن به پوشه
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
