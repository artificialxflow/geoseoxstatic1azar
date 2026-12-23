import { useState } from 'react';
import {
  Play,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import type { QueueItem } from '../types';
import { toPersianDigits } from '../utils/format';

interface NativePublishingQueueProps {
  wpEndpoint: string;
  queue: QueueItem[];
  dailyQuota: number;
  scheduleSlots: string[];
  searchQuery: string;
  onDailyQuotaChange: (val: number) => void;
  onRunQueueManually: () => void;
  onRetryItem: (id: string) => void;
  onNotify: (msg: string) => void;
}

export function NativePublishingQueue({
  wpEndpoint,
  queue,
  dailyQuota,
  scheduleSlots,
  searchQuery,
  onDailyQuotaChange,
  onRunQueueManually,
  onRetryItem,
  onNotify,
}: NativePublishingQueueProps) {
  const [testingConn, setTestingConn] = useState(false);
  const [connVerified, setConnVerified] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const visibleQueue = q
    ? queue.filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.platform.toLowerCase().includes(q)
      )
    : queue;

  const handleTestConnection = () => {
    setTestingConn(true);
    setTimeout(() => {
      setTestingConn(false);
      setConnVerified(true);
      onNotify('اتصال WordPress REST API با موفقیت تأیید شد (کد ۲۰۰).');
    }, 600);
  };

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* Top Integration Row (4 Direct Connection Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <article className="bg-surface border border-border rounded-xl p-4 card-elevated flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-tech font-semibold text-[14px] text-text-primary truncate" dir="ltr">
              WordPress REST API
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
              متصل
            </span>
          </div>
          <p className="font-tech text-[12px] text-text-secondary truncate" dir="ltr">
            {wpEndpoint}
          </p>
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={testingConn}
            className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-border bg-background-mist hover:bg-surface-subtle font-medium text-[12px] text-text-primary transition-colors cursor-pointer"
          >
            {connVerified && <CheckCircle2 className="w-3.5 h-3.5 text-geo-teal" />}
            <span>
              {testingConn ? 'در حال بررسی...' : connVerified ? 'تأیید‌شده' : 'تست اتصال'}
            </span>
          </button>
        </article>

        <article className="bg-surface border border-border rounded-xl p-4 card-elevated flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-tech font-semibold text-[14px] text-text-primary truncate" dir="ltr">
              Direct Webhook / API
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-medium text-[12px] shrink-0">
              کلید امن فعال
            </span>
          </div>
          <p className="font-mono text-[12px] text-text-secondary truncate" dir="ltr">
            POST /api/v1/geoseox-ingest
          </p>
          <span className="text-[13px] text-text-secondary">ارسال مستقیم به سایت‌های اختصاصی</span>
        </article>

        <article className="bg-surface border border-border rounded-xl p-4 card-elevated flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[15px] text-text-primary">ذخیره‌سازی رسانه</span>
            <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
              فعال
            </span>
          </div>
          <p className="text-[13px] font-medium text-text-primary">فضای ابری بومی GeoSEOx</p>
          <span className="text-[12px] text-text-secondary tabular-nums">
            ۱.۸ گیگابایت از ۲۰ گیگابایت استفاده‌شده
          </span>
        </article>

        <article className="bg-surface border border-border rounded-xl p-4 card-elevated flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[15px] text-text-primary">زمان‌بند داخلی</span>
            <span className="px-2.5 py-0.5 rounded-full bg-geo-teal-soft text-on-geo-teal-soft font-medium text-[12px] shrink-0">
              فعال
            </span>
          </div>
          <p className="text-[13px] text-text-secondary">انتشار خودکار بدون نیاز به ابزار واسط</p>
          <span className="text-[12px] text-text-secondary tabular-nums">
            تلاش خودکار مجدد: تا ۳ بار
          </span>
        </article>
      </section>

      {/* Queue Control Bar */}
      <section className="bg-surface border border-border rounded-xl p-4 sm:p-5 card-elevated flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="daily-quota" className="font-medium text-[13px] text-text-primary">
              سهمیهٔ روزانه انتشار:
            </label>
            <input
              id="daily-quota"
              type="range"
              min={1}
              max={15}
              value={dailyQuota}
              onChange={(e) => onDailyQuotaChange(Number(e.target.value))}
              className="w-32 accent-primary cursor-pointer"
            />
            <span className="font-medium text-[12px] text-on-primary-soft bg-primary-soft px-2.5 py-0.5 rounded-full tabular-nums">
              {toPersianDigits(dailyQuota)} مورد در روز
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[13px] text-text-secondary">اسلات‌های تهران:</span>
            {scheduleSlots.map((slot) => (
              <span
                key={slot}
                className="font-tech text-[12px] px-2.5 py-1 rounded-lg bg-background-mist border border-border text-text-primary tabular-nums"
                dir="ltr"
              >
                {slot}
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={onRunQueueManually}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary shadow-sm transition-all font-medium text-[14px] cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>اجرای دستی صف</span>
        </button>
      </section>

      {/* Queue Table (Desktop/Tablet) + Stacked Cards (Mobile) */}
      <section className="bg-surface border border-border rounded-xl overflow-hidden card-elevated">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-background-mist border-b border-border">
              <tr>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                  عنوان مقاله / محصول
                </th>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                  پلتفرم مقصد
                </th>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                  زمان برنامه‌ریزی
                </th>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">وضعیت صف</th>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">تلاش</th>
                <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                  لینک نهایی / اقدام
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visibleQueue.map((item) => {
                const isFailed = item.status === 'failed';
                return (
                  <tr
                    key={item.id}
                    className={
                      isFailed ? 'bg-error-soft/70' : 'hover:bg-background-mist/60 transition-colors'
                    }
                  >
                    <td className="px-4 py-3.5">
                      <div className="text-[14px] font-medium text-text-primary">{item.title}</div>
                      {item.errorMessage && (
                        <div className="text-[12px] text-on-error-soft mt-0.5">
                          {item.errorMessage}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-tech text-[12px] text-text-secondary" dir="ltr">
                      {item.platform}
                    </td>
                    <td
                      className="px-4 py-3.5 font-tech text-[12px] text-text-secondary tabular-nums"
                      dir="ltr"
                    >
                      {item.scheduledAt}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full font-medium text-[12px] whitespace-nowrap ${
                          item.status === 'published'
                            ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                            : item.status === 'sending'
                              ? 'bg-primary-soft text-on-primary-soft'
                              : item.status === 'failed'
                                ? 'bg-surface text-on-error-soft border border-error'
                                : 'bg-surface-subtle text-text-primary'
                        }`}
                      >
                        {item.status === 'published'
                          ? 'منتشرشده'
                          : item.status === 'sending'
                            ? 'در حال ارسال'
                            : item.status === 'failed'
                              ? 'ناموفق'
                              : 'آماده'}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3.5 text-[13px] tabular-nums ${
                        isFailed ? 'text-on-error-soft' : 'text-text-secondary'
                      }`}
                    >
                      {item.attempts}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === 'published' && item.targetUrl ? (
                        <a
                          href={`https://${item.targetUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline font-tech text-[12px]"
                          dir="ltr"
                        >
                          <span>{item.targetUrl}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : item.status === 'failed' ? (
                        <button
                          type="button"
                          onClick={() => onRetryItem(item.id)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-surface border border-border hover:bg-surface-subtle font-medium text-[12px] text-text-primary cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>تلاش مجدد</span>
                        </button>
                      ) : (
                        <span className="text-[13px] text-text-secondary">{item.note}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="flex flex-col gap-3 p-4 md:hidden">
          {visibleQueue.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-xl flex flex-col gap-2 border ${
                item.status === 'failed'
                  ? 'bg-error-soft/70 border-error'
                  : item.status === 'sending'
                    ? 'bg-primary-soft/50 border-primary'
                    : 'bg-background-mist border-border'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                    item.status === 'published'
                      ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                      : item.status === 'sending'
                        ? 'bg-surface text-on-primary-soft'
                        : item.status === 'failed'
                          ? 'bg-surface text-on-error-soft border border-error'
                          : 'bg-surface-subtle text-text-primary'
                  }`}
                >
                  {item.status === 'published'
                    ? 'منتشرشده'
                    : item.status === 'sending'
                      ? 'در حال ارسال'
                      : item.status === 'failed'
                        ? 'ناموفق'
                        : 'آماده'}
                </span>
                {item.status === 'failed' ? (
                  <button
                    type="button"
                    onClick={() => onRetryItem(item.id)}
                    className="px-2.5 py-1 rounded-lg bg-surface border border-border font-medium text-[12px] text-text-primary cursor-pointer"
                  >
                    تلاش مجدد
                  </button>
                ) : (
                  <span className="font-tech text-[12px] text-text-secondary tabular-nums" dir="ltr">
                    {item.scheduledAt}
                  </span>
                )}
              </div>
              <div className="text-[14px] font-semibold text-text-primary">{item.title}</div>
              <div
                className={`text-[12px] ${
                  item.status === 'failed' ? 'text-on-error-soft' : 'text-text-secondary'
                }`}
              >
                {item.errorMessage || item.note || item.platform}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
