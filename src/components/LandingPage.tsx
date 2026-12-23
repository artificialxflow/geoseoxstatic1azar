import {
  Rocket,
  PlayCircle,
  BadgeCheck,
  Smartphone,
  FolderOpen,
  BookOpen,
  Link2,
  Sparkles,
  Globe,
  Building2,
  Cpu,
  Clapperboard,
  Check,
  ClipboardPlus,
} from 'lucide-react';
import type { AppRoute } from '../types';

interface LandingPageProps {
  onNavigate: (route: AppRoute, options?: { dashboardStep?: number }) => void;
}

const OMNICHANNEL_BADGES = [
  { label: 'وردپرس (WordPress)', tone: 'neutral' },
  { label: 'ووکامرس (WooCommerce)', tone: 'neutral' },
  { label: 'سرچ کنسول گوگل (Google Search Console)', tone: 'violet' },
  { label: 'ترب', tone: 'neutral' },
  { label: 'باسلام', tone: 'neutral' },
  { label: 'دیجی‌کالا', tone: 'neutral' },
  { label: 'دیوار', tone: 'neutral' },
  { label: 'اینستاگرام', tone: 'neutral' },
  { label: 'بله', tone: 'teal' },
  { label: 'ایتا', tone: 'teal' },
  { label: 'روبیکا', tone: 'teal' },
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="bg-canvas text-text-primary min-h-screen antialiased overflow-x-hidden">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8 min-w-0">
            <a href="#top" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <span className="font-tech font-bold text-[15px] text-on-primary">X</span>
              </div>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-headline font-bold text-[16px] sm:text-[18px] text-text-primary">
                  جئوسئو‌ایکس
                </span>
                <span className="hidden sm:inline font-tech font-bold text-[15px] text-text-secondary" dir="ltr">
                  (GeoSEO<span className="text-primary">x</span>)
                </span>
              </div>
            </a>
            <nav className="hidden lg:flex items-center gap-6" aria-label="ناوبری اصلی">
              <a
                href="#features"
                className="font-medium text-[14px] text-text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
              >
                امکانات
              </a>
              <a
                href="#omnichannel"
                className="font-medium text-[14px] text-text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
              >
                اتصال به پلتفرم‌ها
              </a>
              <a
                href="#services"
                className="font-medium text-[14px] text-text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
              >
                خدمات اختصاصی
              </a>
              <a
                href="#pricing"
                className="font-medium text-[14px] text-text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
              >
                تعرفه‌ها
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-3 sm:px-4 py-2 rounded-xl border border-border bg-surface hover:bg-surface-subtle font-medium text-[13px] sm:text-[14px] text-text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ورود
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard', { dashboardStep: 1 })}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary shadow-sm transition-colors font-medium text-[13px] sm:text-[14px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              شروع رایگان
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-mist border-b border-border/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-surface border border-border">
                  <span className="w-2 h-2 rounded-full bg-geo-teal shrink-0" />
                  <span className="font-medium text-[12px] text-on-geo-teal-soft">
                    حافظه هوشمند سایت + سرچ کنسول گوگل (Google Search Console)
                  </span>
                </div>
                <h1 className="font-display font-extrabold text-[30px] leading-[42px] sm:text-[42px] sm:leading-[58px] text-text-primary text-balance">
                  محتوایی بسازید که هم در گوگل رتبه بگیرد، هم توسط هوش مصنوعی پیشنهاد شود
                </h1>
                <p className="text-[14px] leading-[25px] sm:text-[16px] sm:leading-[28px] text-text-secondary max-w-prose">
                  جئوسئو‌ایکس ساختار سایت شما را با درخت موضوعی و فولدر‌بندی منظم می‌چیند، کتابچه برند
                  (Brand Book) می‌سازد و مقالات یا صفحات محصول را خودکار روی سایت و شبکه‌های اجتماعی
                  منتشر می‌کند.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard', { dashboardStep: 4 })}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-on-primary shadow-md transition-colors font-medium text-[14px] cursor-pointer whitespace-nowrap"
                  >
                    <Rocket className="w-5 h-5" />
                    <span>شروع رایگان بدون کارت بانکی</span>
                  </button>
                  <a
                    href="#features"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-text-primary transition-colors card-elevated font-medium text-[14px] whitespace-nowrap"
                  >
                    <PlayCircle className="w-5 h-5 text-primary" />
                    <span>مشاهده امکانات</span>
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-text-secondary text-[13px]">
                  <div className="flex items-center gap-1.5">
                    <BadgeCheck className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                    <span>اتصال مستقیم وردپرس و ووکامرس</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BadgeCheck className="w-[18px] h-[18px] text-violet shrink-0" />
                    <span>طراحی‌شده برای زبان فارسی</span>
                  </div>
                </div>
              </div>

              {/* Layered Floating Dashboard Preview */}
              <div className="lg:col-span-6 min-w-0">
                <div className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-geo-teal shrink-0" />
                      <span className="font-semibold text-[15px] text-text-primary truncate">
                        فروشگاه آنلاین «لپ‌تاپ‌مارکت»
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
                      انتشار خودکار: فعال
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-canvas border border-border rounded-xl p-3.5 flex flex-col gap-1">
                      <span className="font-medium text-[12px] text-text-secondary">
                        امتیاز دیده‌شدن در هوش مصنوعی
                      </span>
                      <span className="font-headline font-bold text-[22px] text-on-geo-teal-soft tabular-nums">
                        ۹۳ از ۱۰۰
                      </span>
                      <span className="text-[12px] text-text-secondary">آمادهٔ معرفی توسط AI</span>
                    </div>
                    <div className="bg-canvas border border-border rounded-xl p-3.5 flex flex-col gap-1">
                      <span className="font-medium text-[12px] text-text-secondary">
                        حافظه هوشمند سایت
                      </span>
                      <span className="font-headline font-bold text-[20px] leading-[28px] text-text-primary tabular-nums">
                        ۱۸۴ صفحه بررسی‌شده
                      </span>
                      <span className="text-[12px] text-text-secondary">۱۲ پوشه موضوعی منظم</span>
                    </div>
                    <div className="bg-canvas border border-border rounded-xl p-3.5 flex flex-col gap-1">
                      <span className="font-medium text-[12px] text-text-secondary">
                        برنامه زمان‌بندی و ارسال
                      </span>
                      <span className="font-bold text-[15px] text-on-geo-teal-soft">
                        انتشار خودکار: فعال
                      </span>
                      <span className="text-[12px] text-text-secondary tabular-nums">
                        ارسال بعدی: ساعت ۱۴:۰۰
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                    <div className="sm:col-span-7 bg-violet-soft/60 border border-border rounded-xl p-3.5 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[12px] text-on-violet-soft">
                          پوشه فعال: لپ‌تاپ دانشجویی
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[11px] shrink-0">
                          بدون تکرار موضوع
                        </span>
                      </div>
                      <p className="text-[13px] text-text-secondary leading-relaxed">
                        «مقایسه لپ‌تاپ ایسوس و لنوو برای دانشجویان ۱۴۰۵» — متصل به صفحه خرید و سؤالات
                        متداول.
                      </p>
                    </div>
                    <div className="sm:col-span-5 bg-surface border border-border rounded-xl p-3 flex flex-col justify-between gap-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[12px] text-text-secondary">
                          پیش‌نمایش موبایل
                        </span>
                        <Smartphone className="w-4 h-4 text-primary" />
                      </div>
                      <div className="p-2 rounded-lg bg-canvas border border-border flex flex-col gap-1">
                        <span className="font-medium text-[12px] text-text-primary truncate">
                          خرید لپ‌تاپ دانشجویی
                        </span>
                        <span className="text-[11px] text-on-geo-teal-soft">پاسخ مستقیم آماده ✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Omnichannel Badge Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 card-elevated flex flex-col gap-3">
            <span className="font-medium text-[12px] text-text-secondary text-center">
              یکپارچه با محبوب‌ترین پلتفرم‌ها، فروشگاه‌سازها و پیام‌رسان‌های ایران و جهان
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {OMNICHANNEL_BADGES.map((badge) => (
                <span
                  key={badge.label}
                  className={`px-3 py-1.5 rounded-full border border-border font-medium text-[12px] ${
                    badge.tone === 'violet'
                      ? 'bg-violet-soft text-on-violet-soft'
                      : badge.tone === 'teal'
                        ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                        : 'bg-canvas text-text-primary'
                  }`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="mb-6">
            <h2 className="font-headline font-bold text-[22px] sm:text-[28px] text-text-primary mb-1.5">
              امکانات هوشمند بدون پیچیدگی فنی
            </h2>
            <p className="text-[14px] text-text-secondary">
              همه‌چیز به زبان ساده و در یک مسیر روشن چیده شده است تا سریع‌تر نتیجه بگیرید.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Bento 1 */}
            <article className="md:col-span-7 bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <FolderOpen className="w-5 h-5" />
                  </span>
                  <h3 className="font-semibold text-[18px] text-text-primary">
                    ساختار درختی و فولدر‌بندی
                  </h3>
                </div>
                <p className="text-[14px] text-text-secondary leading-relaxed">
                  موضوعات سایت مثل پوشه‌های منظم دسته‌بندی می‌شوند تا محتوای ستونی (Pillar) و مقالات
                  زیرمجموعه (Cluster) بدون تکرار و تداخل رشد کنند.
                </p>
              </div>
              <div className="bg-canvas border border-border rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[14px] text-text-primary">
                    لپ‌تاپ و تجهیزات
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px]">
                    تکمیل‌شده
                  </span>
                </div>
                <div className="pr-4 border-r-2 border-primary/30 flex flex-col gap-1.5 text-[13px] text-text-secondary">
                  <div className="flex items-center justify-between gap-2">
                    <span>لپ‌تاپ دانشجویی ← راهنمای خرید ۱۴۰۵</span>
                    <span className="text-on-geo-teal-soft font-medium text-[12px] shrink-0">
                      منتشرشده
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>لپ‌تاپ گیمینگ تا ۵۰ میلیون</span>
                    <span className="text-on-warning-soft font-medium text-[12px] shrink-0">
                      نیاز به تولید
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Bento 2 */}
            <article className="md:col-span-5 bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-violet-soft text-violet flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <h3 className="font-semibold text-[18px] text-text-primary">
                    کتابچه برند هوشمند (Brand Book)
                  </h3>
                </div>
                <p className="text-[14px] text-text-secondary leading-relaxed">
                  با یک کلیک لحن برند، مخاطب هدف و مزایای رقابتی شما استخراج می‌شود تا تمام محتواها
                  یکدست نوشته شوند.
                </p>
              </div>
              <div className="bg-canvas border border-border rounded-xl p-4 flex flex-col gap-2 text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-text-secondary shrink-0">لحن برند:</span>
                  <span className="font-semibold text-text-primary text-left">
                    صمیمی، تخصصی و قابل اعتماد
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-text-secondary shrink-0">مخاطب هدف:</span>
                  <span className="font-semibold text-text-primary text-left">
                    دانشجویان و خریداران لپ‌تاپ
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-text-secondary shrink-0">مزیت کلیدی:</span>
                  <span className="font-semibold text-on-geo-teal-soft text-left">
                    گارانتی ۱۸ ماهه و مشاوره رایگان
                  </span>
                </div>
              </div>
            </article>

            {/* Bento 3 */}
            <article className="md:col-span-5 bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center shrink-0">
                    <Link2 className="w-5 h-5" />
                  </span>
                  <h3 className="font-semibold text-[18px] text-text-primary">
                    لینک‌سازی داخلی خودکار
                  </h3>
                </div>
                <p className="text-[14px] text-text-secondary leading-relaxed">
                  حافظه هوشمند سایت بهترین صفحات و محصولات مرتبط را پیدا کرده و به‌صورت طبیعی به هم
                  متصل می‌کند.
                </p>
              </div>
              <div className="bg-canvas border border-border rounded-xl p-3.5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border font-medium text-[12px] text-primary">
                  <Link2 className="w-3.5 h-3.5" />
                  خرید لپ‌تاپ دانشجویی
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border font-medium text-[12px] text-primary">
                  <Link2 className="w-3.5 h-3.5" />
                  مقایسه ایسوس و لنوو
                </span>
              </div>
            </article>

            {/* Bento 4 */}
            <article className="md:col-span-7 bg-surface border border-border rounded-2xl p-5 sm:p-6 card-elevated flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <h3 className="font-semibold text-[18px] text-text-primary">
                    آمادگی پاسخ مستقیم برای هوش مصنوعی
                  </h3>
                </div>
                <p className="text-[14px] text-text-secondary leading-relaxed">
                  افزودن پاسخ کوتاه و استاندارد، جدول مقایسه و سؤالات متداول تا موتورهای هوش مصنوعی
                  سایت شما را به‌عنوان منبع معتبر معرفی کنند.
                </p>
              </div>
              <div className="bg-geo-teal-soft/70 border border-border rounded-xl p-3.5 flex flex-col gap-1">
                <span className="font-medium text-[12px] text-on-geo-teal-soft">
                  پاسخ کوتاه پیشنهادی برای ChatGPT و Gemini
                </span>
                <span className="text-[13px] text-text-primary leading-relaxed">
                  بهترین لپ‌تاپ دانشجویی تا ۵۰ میلیون در سال ۱۴۰۵، مدل‌های سری IdeaPad لنوو و
                  VivoBook ایسوس با رم ۱۶ گیگابایت هستند.
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* High-Contrast Deep Indigo Band */}
        <section id="omnichannel" className="deep-indigo-band text-white py-12 sm:py-16 my-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
              <span className="self-center px-3 py-1 rounded-full bg-white/10 text-slate-300 font-medium text-[12px]">
                انتشار یکپارچه در همه کانال‌ها
              </span>
              <h2 className="font-headline font-bold text-[22px] sm:text-[28px] text-white">
                یک بار بساز، در همه کانال‌ها منتشر کن
              </h2>
              <p className="text-[14px] text-slate-300">
                محتوای تولیدشده هم‌زمان برای وب‌سایت، موتورهای جست‌وجو، فروشگاه‌ها و شبکه‌های اجتماعی
                آماده می‌شود.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 border border-white/15 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[18px] text-white">
                    انتشار مستقیم و خودکار سر ساعت
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
                    اتصال مستقیم
                  </span>
                </div>
                <p className="text-[13px] text-slate-300">
                  ارسال مستقیم و بدون نیاز به کپی‌پیست روی سایت و کانال‌های پیام‌رسان شما طبق برنامه
                  زمان‌بندی:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'وردپرس (WordPress)',
                    'رابط برنامه‌نویسی (API)',
                    'ترب',
                    'بله',
                    'ایتا',
                    'روبیکا',
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white font-medium text-[12px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[18px] text-white">
                    بسته‌های آماده ارسال با یک کلیک
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-violet text-white font-medium text-[12px] shrink-0">
                    خروجی آماده
                  </span>
                </div>
                <p className="text-[13px] text-slate-300">
                  تولید متن، کپشن، هشتگ و تصویر با ابعاد استاندارد هر پلتفرم برای انتشار سریع:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['باسلام', 'دیجی‌کالا', 'دیوار', 'اینستاگرام'].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white font-medium text-[12px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Services Section */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 card-elevated flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-headline font-bold text-[22px] sm:text-[28px] text-text-primary">
                  خدمات اختصاصی و ثبت سفارش
                </h2>
                <p className="text-[14px] text-text-secondary mt-1">
                  علاوه بر پلتفرم هوشمند، تیم فنی ما پروژه‌های اختصاصی کسب‌وکار شما را از صفر تا اجرا
                  پیاده‌سازی می‌کند.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] shadow-sm shrink-0 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ClipboardPlus className="w-5 h-5" />
                <span>ثبت سفارش و مشاوره</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2">
                <Globe className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-[15px] text-text-primary">طراحی سایت و فروشگاه</h3>
                <p className="text-[13px] text-text-secondary">
                  سایت سریع و استاندارد با ساختار آماده برای گوگل و هوش مصنوعی.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2">
                <Building2 className="w-6 h-6 text-geo-teal" />
                <h3 className="font-semibold text-[15px] text-text-primary">
                  پنل مدیریت مشتری و سازمان (CRM / ERP)
                </h3>
                <p className="text-[13px] text-text-secondary">
                  داشبورد اختصاصی برای مدیریت فروش، انبار، تیکت و مشتریان.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2">
                <Cpu className="w-6 h-6 text-violet" />
                <h3 className="font-semibold text-[15px] text-text-primary">اتوماسیون فرآیندها</h3>
                <p className="text-[13px] text-text-secondary">
                  خودکارسازی پاسخ‌گویی، همگام‌سازی سفارش‌ها و گزارش‌گیری روزانه.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2">
                <Clapperboard className="w-6 h-6 text-primary" />
                <h3 className="font-semibold text-[15px] text-text-primary">
                  تولید ویدیو و انیمیشن با هوش مصنوعی
                </h3>
                <p className="text-[13px] text-text-secondary">
                  ساخت تیزر معرفی محصول و ریلز حرفه‌ای برای کمپین‌های فروش.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Pricing Section */}
        <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-headline font-bold text-[22px] sm:text-[28px] text-text-primary mb-2 text-balance">
              تعرفه‌های شفاف برای هر اندازه کسب‌وکار
            </h2>
            <p className="text-[14px] text-text-secondary text-balance">
              با پلن رایگان همیشگی شروع کنید و هر زمان نیاز داشتید ارتقا دهید.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {/* Free */}
            <div className="bg-surface border border-border rounded-2xl p-5 card-elevated flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[17px] text-text-primary">
                    رایگان (شروع همیشگی)
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
                    رایگان
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline font-bold text-[28px] text-text-primary tabular-nums">
                    ۰
                  </span>
                  <span className="text-[13px] text-text-secondary">تومان / ماه</span>
                </div>
                <ul className="flex flex-col gap-2.5 pt-4 border-t border-border text-[13px] text-text-secondary">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span className="tabular-nums">۳ محتوای سئو و AI در ماه</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span className="tabular-nums">ساخت کتابچه برند و ۵۰ صفحه سایت</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>بدون نیاز به کارت بانکی</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-border bg-canvas hover:bg-surface-subtle font-medium text-[14px] text-text-primary transition-colors cursor-pointer"
              >
                شروع رایگان
              </button>
            </div>

            {/* Basic */}
            <div className="bg-surface border border-border rounded-2xl p-5 card-elevated flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[17px] text-text-primary">پایه</h3>
                  <span className="text-[12px] text-text-secondary">۱ وب‌سایت</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline font-bold text-[26px] text-text-primary tabular-nums">
                    ۱,۹۰۰,۰۰۰
                  </span>
                  <span className="text-[13px] text-text-secondary">تومان / ماه</span>
                </div>
                <ul className="flex flex-col gap-2.5 pt-4 border-t border-border text-[13px] text-text-secondary">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span className="tabular-nums">۲۰ مقاله یا صفحه محصول در ماه</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>اتصال وردپرس و سرچ کنسول گوگل</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>درخت موضوعی و لینک داخلی خودکار</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle font-medium text-[14px] text-text-primary transition-colors cursor-pointer"
              >
                انتخاب پلن پایه
              </button>
            </div>

            {/* Pro */}
            <div className="bg-surface border-2 border-primary rounded-2xl p-5 shadow-lg flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[17px] text-text-primary">حرفه‌ای</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-soft text-on-violet-soft font-medium text-[12px] shrink-0">
                    پیشنهاد ویژه
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline font-bold text-[26px] text-primary tabular-nums">
                    ۴,۵۰۰,۰۰۰
                  </span>
                  <span className="text-[13px] text-text-secondary">تومان / ماه</span>
                </div>
                <ul className="flex flex-col gap-2.5 pt-4 border-t border-border text-[13px] text-text-secondary">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span className="tabular-nums">۵۰ مقاله یا محصول در ماه</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>انتشار در پیام‌رسان‌ها و خروجی ترب/باسلام</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>گزارش عملکرد سرچ کنسول گوگل</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="w-full text-center px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] shadow-sm transition-colors cursor-pointer"
              >
                شروع با پلن حرفه‌ای
              </button>
            </div>

            {/* Agency */}
            <div className="bg-surface border border-border rounded-2xl p-5 card-elevated flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[17px] text-text-primary">آژانس</h3>
                  <span className="text-[12px] text-text-secondary">نامحدود</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline font-bold text-[26px] text-text-primary tabular-nums">
                    ۱۱,۸۰۰,۰۰۰
                  </span>
                  <span className="text-[13px] text-text-secondary">تومان / ماه</span>
                </div>
                <ul className="flex flex-col gap-2.5 pt-4 border-t border-border text-[13px] text-text-secondary">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span className="tabular-nums">۲۰۰ مقاله یا محصول در ماه</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>رابط برنامه‌نویسی (API) اختصاصی</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-geo-teal shrink-0" />
                    <span>مدیریت هم‌زمان چندین تیم و مشتری</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle font-medium text-[14px] text-text-primary transition-colors cursor-pointer"
              >
                درخواست مشاوره آژانس
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-surface border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-headline font-bold text-[15px] text-text-primary">
              جئوسئو‌ایکس
            </span>
            <span className="font-tech font-bold text-[15px] text-text-secondary" dir="ltr">
              (GeoSEO<span className="text-primary">x</span>)
            </span>
            <span className="text-[13px] text-text-secondary">
              — پلتفرم هوشمند سئو و دیده‌شدن در هوش مصنوعی
            </span>
          </div>
          <span className="text-[13px] text-text-secondary">
            © ۱۴۰۵ جئوسئو‌ایکس. تمامی حقوق محفوظ است.
          </span>
        </div>
      </footer>
    </div>
  );
}
