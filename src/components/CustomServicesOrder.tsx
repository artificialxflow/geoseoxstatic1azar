import { useState } from 'react';
import {
  Globe,
  FileText,
  Network,
  ClipboardCheck,
  Upload,
  ArrowLeft,
  CheckCircle2,
  BadgeCheck,
} from 'lucide-react';
import type { ServiceOrder } from '../types';

interface CustomServicesOrderProps {
  onSubmitOrder: (order: Omit<ServiceOrder, 'id' | 'code' | 'status' | 'statusLabel' | 'deliveryLabel' | 'createdAt'>) => ServiceOrder;
  onGoToAdminOrders: () => void;
}

const SERVICES = [
  {
    name: 'طراحی سایت اختصاصی + سئو کامل',
    shortTitle: 'طراحی سایت اختصاصی + سئو کامل',
    desc: 'طراحی از پایه با ساختار درختی آماده برای گوگل و هوش مصنوعی',
    basePrice: '۹۵ میلیون تومان',
    priceLine: 'شروع از ۹۵ میلیون تومان',
    tag: 'پیشنهادی',
    icon: Globe,
    iconBox: 'bg-primary text-on-primary',
  },
  {
    name: 'راه‌اندازی وبلاگ و مجله تخصصی سئو‌شده',
    shortTitle: 'راه‌اندازی وبلاگ و مجله سئو‌شده',
    desc: 'پوشه‌بندی موضوعی، سرعت لود زیر ۱ ثانیه و انتشار خودکار',
    basePrice: '۴۵ میلیون تومان',
    priceLine: 'شروع از ۴۵ میلیون تومان',
    icon: FileText,
    iconBox: 'bg-geo-teal-soft text-on-geo-teal-soft',
  },
  {
    name: 'اتصال رابط برنامه‌نویسی (API) و کانال‌های فروش',
    shortTitle: 'اتصال رابط برنامه‌نویسی (API) و کانال‌ها',
    desc: 'یکپارچه‌سازی ترب، باسلام، دیجی‌کالا، ووکامرس و پیام‌رسان‌ها',
    basePrice: '۶۰ میلیون تومان',
    priceLine: 'شروع از ۶۰ میلیون تومان',
    icon: Network,
    iconBox: 'bg-violet-soft text-on-violet-soft',
  },
  {
    name: 'ممیزی جامع سئو و انتقال ساختار محتوا',
    shortTitle: 'ممیزی جامع سئو و اصلاح ساختار',
    desc: 'رفع خطاهای فنی، اصلاح لینک‌سازی داخلی و آماده‌سازی کامل سایت',
    basePrice: '۳۵ میلیون تومان',
    priceLine: 'شروع از ۳۵ میلیون تومان',
    icon: ClipboardCheck,
    iconBox: 'bg-warning-soft text-on-warning-soft',
  },
];

const TIMELINES = ['فوری (۲ هفته)', 'استاندارد (۴ هفته)', 'منعطف (۶ تا ۸ هفته)'];
const BUDGETS = [
  '۳۵ تا ۶۰ میلیون',
  '۶۰ تا ۱۰۰ میلیون',
  '۱۰۰ تا ۱۸۰ میلیون',
  'بالای ۱۸۰ میلیون',
];

export function CustomServicesOrder({
  onSubmitOrder,
  onGoToAdminOrders,
}: CustomServicesOrderProps) {
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [timeline, setTimeline] = useState('استاندارد (۴ هفته)');
  const [budget, setBudget] = useState('۱۰۰ تا ۱۸۰ میلیون');
  const [brandName, setBrandName] = useState('فروشگاه لپ‌تاپ‌مارکت');
  const [siteUrl, setSiteUrl] = useState('https://laptopmarket.ir');
  const [phone, setPhone] = useState('09123456789');
  const [email, setEmail] = useState('ali@laptopmarket.ir');
  const [notes, setNotes] = useState(
    'بازطراحی صفحه اصلی فروشگاه و راه‌اندازی بخش راهنمای خرید لپ‌تاپ با اتصال مستقیم به ووکامرس و ترب.'
  );
  const [fileName, setFileName] = useState('');
  const [createdOrder, setCreatedOrder] = useState<ServiceOrder | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = onSubmitOrder({
      serviceName: selectedService.name,
      basePrice: selectedService.basePrice,
      timeline,
      budget,
      brandName,
      siteUrl,
      phone,
      email,
      notes,
      fileName: fileName || undefined,
    });
    setCreatedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* Success Banner */}
      {createdOrder && (
        <div className="p-4 sm:p-5 rounded-2xl bg-geo-teal-soft border border-geo-teal/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-on-geo-teal-soft shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-[15px] text-on-geo-teal-soft">
                سفارش شما با کد{' '}
                <span className="font-tech" dir="ltr">
                  {createdOrder.code}
                </span>{' '}
                با موفقیت ثبت شد!
              </h2>
              <p className="text-[13px] text-text-primary">
                درخواست شما به بخش سفارش‌های پنل مدیریت ارسال شد و کارشناس فنی ظرف ۲ ساعت با شما
                تماس می‌گیرد.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToAdminOrders}
            className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[12px] shrink-0 text-center transition-colors cursor-pointer"
          >
            مشاهده در پنل مدیریت
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Form Column (7 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-5 min-w-0">
          {/* Step 1: Select Service */}
          <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4">
            <div>
              <h2 className="font-semibold text-[18px] text-text-primary">
                ۱. نوع خدمت مورد نیاز خود را انتخاب کنید
              </h2>
              <p className="text-[13px] text-text-secondary">
                تمام خدمات با ساختار استاندارد سئو، سرعت بالا و اتصال کامل به پلتفرم جئوسئو‌ایکس
                تحویل می‌شوند.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((svc) => {
                const Icon = svc.icon;
                const active = selectedService.name === svc.name;
                return (
                  <button
                    key={svc.name}
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className={`text-right p-4 rounded-xl flex flex-col gap-2 transition-all cursor-pointer ${
                      active
                        ? 'border-2 border-primary bg-primary-soft/60'
                        : 'border border-border bg-canvas hover:border-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${svc.iconBox}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      {svc.tag && (
                        <span className="font-medium text-[12px] text-on-primary-soft">
                          {svc.tag}
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-[15px] text-text-primary">
                      {svc.shortTitle}
                    </div>
                    <p className="text-[13px] text-text-secondary leading-relaxed">{svc.desc}</p>
                    <span className="font-medium text-[12px] text-primary pt-1">
                      {svc.priceLine}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Timeline & Budget */}
          <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4">
            <h2 className="font-semibold text-[18px] text-text-primary">
              ۲. زمان‌بندی و محدوده بودجه
            </h2>

            <div className="flex flex-col gap-2">
              <span className="font-medium text-[12px] text-text-primary">زمان تحویل مدنظر</span>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((tl) => {
                  const active = timeline === tl;
                  return (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setTimeline(tl)}
                      className={`px-3.5 py-2 rounded-xl font-medium text-[12px] transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-primary bg-primary-soft text-on-primary-soft'
                          : 'border border-border bg-canvas text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {tl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-medium text-[12px] text-text-primary">
                محدوده بودجه پیش‌بینی‌شده (تومان)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BUDGETS.map((bg) => {
                  const active = budget === bg;
                  return (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setBudget(bg)}
                      className={`px-3 py-2 rounded-xl font-medium text-[12px] transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-primary bg-primary-soft text-on-primary-soft'
                          : 'border border-border bg-canvas text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {bg}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step 3: Brief & Contact */}
          <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4">
            <h2 className="font-semibold text-[18px] text-text-primary">
              ۳. اطلاعات پروژه و راه‌های ارتباطی
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[12px] text-text-primary">
                  نام برند یا کسب‌وکار
                </span>
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-canvas text-[14px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[12px] text-text-primary">
                  آدرس سایت فعلی (اختیاری)
                </span>
                <input
                  type="url"
                  dir="ltr"
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-canvas font-tech text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[12px] text-text-primary">شماره تماس مستقیم</span>
                <input
                  type="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-canvas font-tech text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-medium text-[12px] text-text-primary">ایمیل کاری</span>
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-canvas font-tech text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-medium text-[12px] text-text-primary">
                توضیحات، اهداف و لینک نمونه‌های مدنظر
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-border bg-canvas text-[13px] text-text-primary focus:border-primary focus:outline-none"
              />
            </label>

            <div className="p-4 rounded-xl border border-dashed border-border-strong bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Upload className="w-[22px] h-[22px] text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="font-medium text-[12px] text-text-primary">
                    آپلود فایل معرفی پروژه یا کتابچه برند (اختیاری)
                  </span>
                  <span className="text-[12px] text-text-secondary">
                    فرمت‌های مجاز: PDF، Word یا تصویر تا ۱۰ مگابایت
                  </span>
                </div>
              </div>
              <label className="px-3.5 py-2 rounded-xl bg-surface border border-border hover:border-primary text-text-primary font-medium text-[12px] cursor-pointer shrink-0 text-center">
                انتخاب فایل
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                />
              </label>
            </div>
            {fileName && (
              <span className="text-[13px] text-on-geo-teal-soft font-medium">
                فایل انتخاب‌شده: {fileName}
              </span>
            )}
          </section>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[14px] flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <span>ثبت سفارش و ارسال به پنل مدیریت</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </form>

        {/* Right Summary & Trust Column (5 cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20 min-w-0">
          <div className="bg-surface border border-border rounded-2xl p-5 card-elevated flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border pb-3 gap-2">
              <h2 className="font-semibold text-[18px] text-text-primary">خلاصه سفارش شما</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
                مشاوره اولیه رایگان
              </span>
            </div>

            <div className="flex flex-col gap-3 text-[13px]">
              <div className="flex items-start justify-between gap-2">
                <span className="text-text-secondary shrink-0">خدمت انتخاب‌شده:</span>
                <span className="font-medium text-text-primary text-left">
                  {selectedService.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-secondary">زمان‌بندی تحویل:</span>
                <span className="font-medium text-text-primary">{timeline}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-text-secondary">محدوده بودجه:</span>
                <span className="font-medium text-primary">{budget}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
                <span className="text-text-secondary">برآورد پایه این خدمت:</span>
                <span className="font-headline font-bold text-[15px] text-text-primary">
                  {selectedService.basePrice}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2">
              <span className="font-medium text-[12px] text-text-primary">
                موارد تضمین‌شده در تمام سفارش‌ها:
              </span>
              <ul className="flex flex-col gap-1.5 text-[13px] text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span>تحلیل کامل ساختار سایت و پوشه‌بندی موضوعی</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span>تنظیم کتابچه برند (Brand Book) در داشبورد شما</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-[18px] h-[18px] text-geo-teal shrink-0" />
                  <span>آموزش کامل تیم محتوا و ۳ ماه پشتیبانی فنی</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-gradient-to-br from-[#1E1B4B] to-text-primary text-white flex flex-col gap-2.5 card-elevated">
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-[#5EEAD4] shrink-0" />
              <span className="font-semibold text-[15px]">ضمانت اتصال مستقیم به جئوسئو‌ایکس</span>
            </div>
            <p className="text-[13px] text-slate-300 leading-relaxed">
              پس از تحویل پروژه، سایت جدید شما به‌صورت خودکار به میز کار جئوسئو‌ایکس متصل می‌شود تا
              تولید و انتشار محتوا بدون وقفه ادامه یابد.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
