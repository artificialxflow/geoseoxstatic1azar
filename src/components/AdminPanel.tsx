import { useState } from 'react';
import {
  Users,
  Award,
  ClipboardList,
  Upload,
  Store,
  ReceiptText,
  UserCog,
  Activity,
  Search,
  UserPlus,
  X,
} from 'lucide-react';
import type {
  ActivityLog,
  AdminCustomer,
  ServiceOrder,
  TeamMember,
} from '../types';
import { toPersianDigits } from '../utils/format';
import { AvatarImg } from './AvatarImg';

interface AdminPanelProps {
  initialTab?: 'customers' | 'orders' | 'team' | 'reports';
  customers: AdminCustomer[];
  orders: ServiceOrder[];
  team: TeamMember[];
  activities: ActivityLog[];
  onApproveOrder: (orderId: string) => void;
  onAddTeamMember: (name: string, roleSummary: string, badge: string) => void;
  onGoToServices: () => void;
}

export function AdminPanel({
  initialTab = 'customers',
  customers,
  orders,
  team,
  activities,
  onApproveOrder,
  onAddTeamMember,
  onGoToServices,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'customers' | 'orders' | 'team' | 'reports'>(
    initialTab
  );
  const [customerSearch, setCustomerSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberBadge, setMemberBadge] = useState('سئو و محتوا');

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;

  const filteredCustomers = customers.filter((cust) => {
    const q = customerSearch.trim().toLowerCase();
    const matchQ =
      !q ||
      cust.brand.toLowerCase().includes(q) ||
      cust.domain.toLowerCase().includes(q);
    const matchPlan = planFilter === 'all' || cust.plan === planFilter;
    return matchQ && matchPlan;
  });

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) return;
    onAddTeamMember(
      memberName.trim(),
      memberRole.trim() || 'همکار تیم · دسترسی بررسی محتوا',
      memberBadge
    );
    setMemberName('');
    setMemberRole('');
    setShowTeamModal(false);
  };

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* KPI Summary Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-2xl p-4 card-elevated flex flex-col gap-1.5 min-w-0">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[12px] text-text-secondary">مشتریان فعال</span>
            <span className="w-8 h-8 rounded-lg bg-primary-soft text-on-primary-soft flex items-center justify-center">
              <Users className="w-[18px] h-[18px]" />
            </span>
          </div>
          <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
            ۴۸۰
          </span>
          <span className="text-[13px] text-on-geo-teal-soft">+۲۸ کسب‌وکار جدید در این ماه</span>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 card-elevated flex flex-col gap-1.5 min-w-0">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[12px] text-text-secondary">اشتراک‌های فعال پولی</span>
            <span className="w-8 h-8 rounded-lg bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center">
              <Award className="w-[18px] h-[18px]" />
            </span>
          </div>
          <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
            ۳۱۲
          </span>
          <span className="text-[13px] text-text-secondary">بیشترین سهم: پلن حرفه‌ای (۶۴٪)</span>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 card-elevated flex flex-col gap-1.5 min-w-0">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[12px] text-text-secondary">
              سفارش‌های خدمات اختصاصی
            </span>
            <span className="w-8 h-8 rounded-lg bg-violet-soft text-on-violet-soft flex items-center justify-center">
              <ClipboardList className="w-[18px] h-[18px]" />
            </span>
          </div>
          <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
            {toPersianDigits(orders.length + 9)}
          </span>
          <span className="text-[13px] text-on-warning-soft">
            {toPersianDigits(pendingOrdersCount)} سفارش در انتظار بررسی اولیه
          </span>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 card-elevated flex flex-col gap-1.5 min-w-0">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[12px] text-text-secondary">
              محتوای منتشرشده ماه جاری
            </span>
            <span className="w-8 h-8 rounded-lg bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center">
              <Upload className="w-[18px] h-[18px]" />
            </span>
          </div>
          <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
            ۴,۸۶۰
          </span>
          <span className="text-[13px] text-on-geo-teal-soft">۹۸.۴٪ ارسال موفق به سایت‌ها</span>
        </div>
      </section>

      {/* Section Switcher Tabs */}
      <section
        className="bg-surface border border-border rounded-2xl p-2 card-elevated flex flex-wrap gap-2"
        role="tablist"
        aria-label="بخش‌های پنل مدیریت"
      >
        {[
          { id: 'customers' as const, label: 'مشتریان و اشتراک‌ها', icon: Store },
          {
            id: 'orders' as const,
            label: 'سفارش‌ها و پرداخت‌ها',
            icon: ReceiptText,
            count: pendingOrdersCount,
          },
          { id: 'team' as const, label: 'همکاران و سطوح دسترسی', icon: UserCog },
          { id: 'reports' as const, label: 'گزارش مصرف و فعالیت‌ها', icon: Activity },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl font-medium text-[12px] flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-canvas text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" />
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-medium text-[11px] tabular-nums">
                  {toPersianDigits(tab.count)} جدید
                </span>
              )}
            </button>
          );
        })}
      </section>

      {/* TAB 1: Customers */}
      {activeTab === 'customers' && (
        <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[18px] text-text-primary">
                مدیریت مشتریان و پلن‌های اشتراک
              </h2>
              <p className="text-[13px] text-text-secondary">
                مشاهده وضعیت مصرف ماهانه، پلن فعال و دسترسی سریع به تنظیمات هر حساب
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:flex-initial">
                <input
                  type="search"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="جست‌وجوی نام برند یا دامنه..."
                  className="w-full sm:w-56 pr-9 pl-3 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-primary focus:border-primary focus:outline-none"
                />
                <Search className="w-4 h-4 text-text-secondary absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                aria-label="فیلتر پلن"
                className="px-3 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-primary focus:border-primary focus:outline-none"
              >
                <option value="all">همه پلن‌ها</option>
                <option value="سازمانی">سازمانی</option>
                <option value="حرفه‌ای">حرفه‌ای</option>
                <option value="شروع">شروع</option>
                <option value="رایگان">رایگان</option>
              </select>
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-right border-collapse">
              <thead className="bg-canvas border-b border-border">
                <tr>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    نام برند و دامنه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">نوع سایت</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    پلن اشتراک
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    مصرف ماهانه
                  </th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">وضعیت</th>
                  <th className="px-4 py-3 font-medium text-[12px] text-text-secondary">
                    تاریخ تمدید
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                {filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-canvas/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-[14px] text-text-primary">{cust.brand}</div>
                      <div className="font-tech text-[12px] text-text-secondary" dir="ltr">
                        {cust.domain}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-secondary">{cust.siteType}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full font-medium text-[12px] ${
                          cust.plan === 'سازمانی'
                            ? 'bg-violet-soft text-on-violet-soft'
                            : cust.plan === 'رایگان'
                              ? 'bg-canvas text-text-secondary'
                              : 'bg-primary-soft text-on-primary-soft'
                        }`}
                      >
                        {cust.plan}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-primary tabular-nums">
                      {cust.usage}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full font-medium text-[12px] ${
                          cust.statusLevel === 'teal'
                            ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                            : 'bg-warning-soft text-on-warning-soft'
                        }`}
                      >
                        {cust.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-text-secondary tabular-nums">
                      {cust.renewalDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filteredCustomers.map((cust) => (
              <div
                key={cust.id}
                className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-medium text-[14px] text-text-primary">{cust.brand}</div>
                    <div className="font-tech text-[12px] text-text-secondary" dir="ltr">
                      {cust.domain}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                      cust.statusLevel === 'teal'
                        ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                        : 'bg-warning-soft text-on-warning-soft'
                    }`}
                  >
                    {cust.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[13px] text-text-secondary pt-1 border-t border-border">
                  <span>پلن {cust.plan}</span>
                  <span className="tabular-nums text-text-primary">{cust.usage}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: Orders */}
      {activeTab === 'orders' && (
        <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[18px] text-text-primary">
                سفارش‌های خدمات اختصاصی و پرداخت‌ها
              </h2>
              <p className="text-[13px] text-text-secondary">
                درخواست‌های ثبت‌شده از صفحه خدمات اختصاصی به‌صورت خودکار در این فهرست قرار می‌گیرند.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToServices}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[12px] transition-colors cursor-pointer"
            >
              ثبت سفارش جدید
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-canvas border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-tech text-[12px] text-primary font-semibold" dir="ltr">
                      {ord.code}
                    </span>
                    <span className="font-medium text-[14px] text-text-primary">
                      {ord.serviceName}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-medium text-[12px] ${
                        ord.status === 'pending'
                          ? 'bg-warning-soft text-on-warning-soft'
                          : 'bg-geo-teal-soft text-on-geo-teal-soft'
                      }`}
                    >
                      {ord.statusLabel}
                    </span>
                  </div>
                  <span className="text-[13px] text-text-secondary">
                    مشتری: {ord.brandName} · زمان‌بندی: {ord.timeline} · بودجه: {ord.budget}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {ord.status === 'pending' ? (
                    <button
                      type="button"
                      onClick={() => onApproveOrder(ord.id)}
                      className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-on-primary font-medium text-[12px] transition-colors cursor-pointer"
                    >
                      تایید و ارسال پیش‌فاکتور
                    </button>
                  ) : (
                    <span
                      className={`px-3 py-1.5 rounded-lg font-medium text-[12px] shrink-0 ${
                        ord.status === 'completed'
                          ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                          : 'bg-surface border border-border text-text-secondary'
                      }`}
                    >
                      {ord.deliveryLabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: Team */}
      {activeTab === 'team' && (
        <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[18px] text-text-primary">
                همکاران و سطوح دسترسی
              </h2>
              <p className="text-[13px] text-text-secondary">
                تعیین نقش مدیران، کارشناسان سئو و پشتیبان‌ها در مدیریت مشتریان و تایید محتوا
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTeamModal(true)}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[12px] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <UserPlus className="w-[18px] h-[18px]" />
              <span>افزودن همکار</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {team.map((tm) => {
              const badgeCls =
                tm.badgeColor === 'teal'
                  ? 'bg-geo-teal-soft text-on-geo-teal-soft'
                  : tm.badgeColor === 'violet'
                    ? 'bg-violet-soft text-on-violet-soft'
                    : tm.badgeColor === 'warning'
                      ? 'bg-warning-soft text-on-warning-soft'
                      : 'bg-primary-soft text-on-primary-soft';
              return (
                <div
                  key={tm.id}
                  className="p-4 rounded-xl bg-canvas border border-border flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {tm.avatar ? (
                      <AvatarImg
                        src={tm.avatar}
                        alt={tm.name}
                        initials={tm.initials}
                        className="w-10 h-10 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-headline font-bold text-[13px] shrink-0 ${badgeCls}`}
                      >
                        {tm.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-[14px] text-text-primary truncate">
                        {tm.name}
                      </div>
                      <div className="text-[13px] text-text-secondary truncate">
                        {tm.roleSummary}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-medium text-[12px] shrink-0 ${badgeCls}`}
                  >
                    {tm.badge}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: Reports & Activity */}
      {activeTab === 'reports' && (
        <section className="bg-surface border border-border rounded-2xl p-4 sm:p-6 card-elevated flex flex-col gap-5 min-w-0">
          <div>
            <h2 className="font-semibold text-[18px] text-text-primary">
              گزارش مصرف و رخدادهای اخیر
            </h2>
            <p className="text-[13px] text-text-secondary">
              خلاصه عملکرد تولید محتوا، انتشار خودکار و رویدادهای مهم حساب‌ها
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
              <span className="font-medium text-[12px] text-text-secondary">
                انتشار در وردپرس و ووکامرس
              </span>
              <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
                ۳,۴۲۰ صفحه
              </span>
              <span className="text-[13px] text-on-geo-teal-soft">۷۰٪ از کل خروجی ماه</span>
            </div>
            <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
              <span className="font-medium text-[12px] text-text-secondary">
                ارسال به شبکه‌ها و پیام‌رسان‌ها
              </span>
              <span className="font-headline font-bold text-[22px] text-text-primary tabular-nums">
                ۱,۴۴۰ پست
              </span>
              <span className="text-[13px] text-text-secondary">اینستاگرام، بله، ایتا و روبیکا</span>
            </div>
            <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col gap-1">
              <span className="font-medium text-[12px] text-text-secondary">
                میانگین امتیاز کیفیت سئو
              </span>
              <span className="font-headline font-bold text-[22px] text-primary tabular-nums">
                ۹۱ از ۱۰۰
              </span>
              <span className="text-[13px] text-on-geo-teal-soft">
                افزایش ۶ امتیازی نسبت به ماه قبل
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-medium text-[14px] text-text-primary">آخرین فعالیت‌های ثبت‌شده</h3>
            {activities.map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-xl bg-canvas border border-border flex flex-wrap items-center justify-between gap-2"
              >
                <span className="text-[13px] text-text-primary">{act.text}</span>
                <span className="text-[13px] text-text-secondary">{act.timeAgo}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Add Team Member Modal */}
      {showTeamModal && (
        <div className="fixed inset-0 z-50 bg-text-primary/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateMember}
            className="bg-surface border border-border rounded-2xl p-5 w-full max-w-md card-elevated-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-[16px] text-text-primary">افزودن همکار جدید</h4>
              <button
                type="button"
                onClick={() => setShowTeamModal(false)}
                className="p-1 rounded-lg hover:bg-surface-subtle cursor-pointer"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-text-primary">نام و نام خانوادگی</span>
              <input
                type="text"
                required
                autoFocus
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="مثلاً: رضا نوری"
                className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-[14px] text-text-primary focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-text-primary">شرح مسئولیت</span>
              <input
                type="text"
                value={memberRole}
                onChange={(e) => setMemberRole(e.target.value)}
                placeholder="مثلاً: کارشناس محتوا و بازبینی مقالات"
                className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-[13px] text-text-primary focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-text-primary">نقش و سطح دسترسی</span>
              <select
                value={memberBadge}
                onChange={(e) => setMemberBadge(e.target.value)}
                className="rounded-xl border border-border bg-canvas px-3.5 py-2 text-[13px] text-text-primary focus:border-primary focus:outline-none"
              >
                <option value="سئو و محتوا">سئو و محتوا</option>
                <option value="فنی و اتصال">فنی و اتصال</option>
                <option value="پشتیبانی">پشتیبانی</option>
                <option value="مدیر کل">مدیر کل</option>
              </select>
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowTeamModal(false)}
                className="px-4 py-2 rounded-xl border border-border bg-canvas text-[13px] text-text-secondary cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-[13px] font-medium cursor-pointer"
              >
                افزودن به تیم
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
