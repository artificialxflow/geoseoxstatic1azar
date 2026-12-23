import React, { useState } from 'react';
import {
  LayoutDashboard,
  GitBranch,
  Database,
  FileEdit,
  Send,
  Wrench,
  ShieldCheck,
  Route,
  FolderOpen,
  Menu,
  X,
  ChevronsUpDown,
  Search,
  Bell,
  Check,
  Clock,
} from 'lucide-react';
import type { ActivityLog, AppRoute, ProjectId, ProjectInfo } from '../types';
import { ASSETS } from '../data/initialData';
import { toPersianDigits } from '../utils/format';
import { AvatarImg } from './AvatarImg';

interface AppShellProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, options?: { dashboardStep?: number }) => void;
  title: string;
  badgeText?: string;
  badgeTone?: 'primary' | 'teal' | 'violet';
  activeProject: ProjectInfo;
  projects: Record<ProjectId, ProjectInfo>;
  onSwitchProject: (id: ProjectId) => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  searchPlaceholder?: string;
  showSearch?: boolean;
  showNotifications?: boolean;
  activities?: ActivityLog[];
  sidebarVariant?: 'dashboard' | 'workspace' | 'services' | 'admin';
  activeDashboardStep?: number;
  statusCardTitle?: string;
  statusCardSubtitle?: string;
  statusCardTone?: 'teal' | 'violet';
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  route,
  onNavigate,
  title,
  badgeText,
  badgeTone = 'primary',
  activeProject,
  projects,
  onSwitchProject,
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'جست‌وجو...',
  showSearch = false,
  showNotifications = false,
  activities = [],
  sidebarVariant = 'workspace',
  activeDashboardStep = 4,
  statusCardTitle,
  statusCardSubtitle,
  statusCardTone = 'teal',
  headerAction,
  children,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const badgeClasses =
    badgeTone === 'teal'
      ? 'bg-geo-teal-soft text-on-geo-teal-soft'
      : badgeTone === 'violet'
        ? 'bg-violet-soft text-on-violet-soft'
        : 'bg-primary-soft text-on-primary-soft';

  const handleNav = (target: AppRoute, dashboardStep?: number) => {
    setSidebarOpen(false);
    onNavigate(target, dashboardStep ? { dashboardStep } : undefined);
  };

  const navItemClass = (active: boolean) =>
    `w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-medium text-[14px] leading-[20px] text-right transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'bg-primary-soft text-on-primary-soft'
        : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary'
    }`;

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-canvas text-text-primary">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-text-primary/30 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Slim Collapsible RTL Right Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-[248px] shrink-0 bg-surface border-l border-border min-h-screen flex flex-col justify-between p-4 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-5">
          {/* Logo Row */}
          <div className="flex items-center justify-between px-1 pt-1">
            <button
              type="button"
              onClick={() => handleNav('landing')}
              className="flex items-center gap-2.5 text-right cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-hover to-primary flex items-center justify-center shadow-sm shrink-0">
                <span className="font-tech font-bold text-[15px] text-on-primary">X</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-headline font-bold text-[15px] text-text-primary">
                  جئوسئو‌ایکس
                </span>
                <span className="font-tech text-[12px] text-text-secondary" dir="ltr">
                  GeoSEO<span className="text-primary">x</span>
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="بستن منو"
              className="lg:hidden p-1.5 rounded-lg text-text-secondary hover:bg-surface-subtle cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Project / Workspace Switcher */}
          <div className="relative">
            {sidebarVariant === 'admin' ? (
              <div className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-canvas border border-border">
                <div className="flex items-center gap-2.5 text-right min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-primary-soft text-on-primary-soft flex items-center justify-center font-headline text-[12px] font-bold shrink-0">
                    مد
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium text-[12px] text-text-primary truncate">
                      مدیریت مرکزی
                    </span>
                    <span className="text-[11px] text-text-secondary truncate">
                      سطح دسترسی: مدیر کل
                    </span>
                  </div>
                </div>
                <ShieldCheck className="w-[18px] h-[18px] text-text-secondary shrink-0" />
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setProjectMenuOpen((v) => !v)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-canvas border border-border hover:border-border-strong transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 text-right min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center font-headline text-[12px] font-bold shrink-0">
                      {activeProject.shortCode}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-medium text-[12px] text-text-primary truncate">
                        {activeProject.name}
                      </span>
                      <span className="text-[11px] text-text-secondary truncate" dir="ltr">
                        {activeProject.domain}
                      </span>
                    </div>
                  </div>
                  <ChevronsUpDown className="w-[18px] h-[18px] text-text-secondary shrink-0" />
                </button>

                {projectMenuOpen && (
                  <div className="absolute top-full inset-x-0 mt-1.5 z-30 bg-surface border border-border rounded-xl p-1.5 card-elevated flex flex-col gap-1">
                    {(Object.values(projects) as ProjectInfo[]).map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          onSwitchProject(proj.id);
                          setProjectMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-right text-[13px] transition-colors cursor-pointer ${
                          proj.id === activeProject.id
                            ? 'bg-primary-soft text-on-primary-soft'
                            : 'hover:bg-surface-subtle text-text-primary'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-6 h-6 rounded-md bg-geo-teal-soft text-on-geo-teal-soft flex items-center justify-center text-[11px] font-bold shrink-0">
                            {proj.shortCode}
                          </span>
                          <span className="truncate font-medium">{proj.name}</span>
                        </div>
                        {proj.id === activeProject.id && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Primary Navigation */}
          <nav className="flex flex-col gap-1" aria-label="منوی اصلی">
            <button
              type="button"
              onClick={() => handleNav('dashboard', 1)}
              className={navItemClass(route === 'dashboard' && activeDashboardStep <= 3)}
            >
              <Route className="w-5 h-5 shrink-0" />
              <span>مسیر هوشمند تولید</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('dashboard', 4)}
              className={navItemClass(route === 'dashboard' && activeDashboardStep === 4)}
            >
              <FolderOpen className="w-5 h-5 shrink-0" />
              <span>درخت موضوعی و پوشه‌ها</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('site-rag')}
              className={navItemClass(route === 'site-rag')}
            >
              <GitBranch className="w-5 h-5 shrink-0" />
              <span>نقشه سایت و ایده‌ساز RAG</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('hub')}
              className={navItemClass(route === 'hub')}
            >
              <Database className="w-5 h-5 shrink-0" />
              <span>کلیدواژه‌ها و کاتالوگ</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('studio')}
              className={navItemClass(route === 'studio')}
            >
              <FileEdit className="w-5 h-5 shrink-0" />
              <span>استودیوی تولید GEO</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('publishing')}
              className={navItemClass(route === 'publishing')}
            >
              <Send className="w-5 h-5 shrink-0" />
              <span>صف انتشار داخلی</span>
            </button>

            <div className="my-2 border-t border-border" />

            <button
              type="button"
              onClick={() => handleNav('services')}
              className={navItemClass(route === 'services')}
            >
              <Wrench className="w-5 h-5 shrink-0" />
              <span>خدمات اختصاصی</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={navItemClass(route === 'admin')}
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>پنل مدیریت</span>
            </button>
          </nav>
        </div>

        {/* Bottom Status Card */}
        <div
          className={`p-3 rounded-xl border border-border flex items-center gap-2.5 ${
            statusCardTone === 'violet' ? 'bg-violet-soft/80' : 'bg-geo-teal-soft/80'
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              statusCardTone === 'violet' ? 'bg-violet' : 'bg-geo-teal'
            }`}
          />
          <div className="flex flex-col min-w-0">
            <span
              className={`font-medium text-[12px] truncate ${
                statusCardTone === 'violet' ? 'text-on-violet-soft' : 'text-on-geo-teal-soft'
              }`}
            >
              {statusCardTitle || 'حافظه هوشمند سایت فعال'}
            </span>
            <span className="text-[12px] text-text-secondary tabular-nums truncate">
              {statusCardSubtitle || `${toPersianDigits(activeProject.pagesSynced)} صفحه بررسی‌شده`}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-surface/95 backdrop-blur-md border-b border-border px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="باز کردن منو"
              className="lg:hidden p-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle text-text-primary cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-headline font-bold text-[15px] sm:text-[18px] text-text-primary truncate">
              {title}
            </h1>
            {badgeText && (
              <span
                className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full font-medium text-[12px] shrink-0 whitespace-nowrap ${badgeClasses}`}
              >
                {badgeText}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {showSearch && onSearchChange && (
              <div className="relative hidden md:block w-52 lg:w-68">
                <Search className="w-4 h-4 text-text-secondary absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pr-9 pl-3 py-1.5 rounded-lg bg-background-mist border border-border text-[13px] text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
                />
              </div>
            )}

            {headerAction ? (
              headerAction
            ) : (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-medium text-[12px] tabular-nums whitespace-nowrap shrink-0">
                {toPersianDigits(activeProject.quotaUsed)} از{' '}
                {toPersianDigits(activeProject.quotaTotal)} محتوا
              </span>
            )}

            {showNotifications && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((v) => !v)}
                  aria-label="اعلان‌ها"
                  className="w-9 h-9 rounded-lg border border-border bg-surface hover:bg-surface-subtle flex items-center justify-center text-text-secondary relative cursor-pointer"
                >
                  <Bell className="w-[18px] h-[18px]" />
                  <span className="w-2 h-2 rounded-full bg-primary absolute top-1.5 left-1.5" />
                </button>
                {notifOpen && (
                  <div className="absolute left-0 top-full mt-2 w-72 sm:w-80 z-40 bg-surface border border-border rounded-xl p-3 card-elevated-lg flex flex-col gap-2">
                    <div className="flex items-center justify-between pb-2 border-b border-border">
                      <span className="font-semibold text-[13px] text-text-primary">
                        آخرین اعلان‌ها
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-[12px] text-primary hover:underline cursor-pointer"
                      >
                        بستن
                      </button>
                    </div>
                    {activities.slice(0, 3).map((act) => (
                      <div
                        key={act.id}
                        className="p-2.5 rounded-lg bg-background-mist text-[12px] flex flex-col gap-1"
                      >
                        <span className="text-text-primary leading-relaxed">{act.text}</span>
                        <span className="text-text-muted flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {act.timeAgo}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <AvatarImg
              src={ASSETS.avatarAli}
              alt="علی محمدی"
              initials="ع‌م"
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
          </div>
        </header>

        {/* Page Body */}
        <main className="p-4 sm:p-6 pb-24 lg:pb-8 flex flex-col gap-5 min-w-0 w-full max-w-6xl mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Navigation (<lg) */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur-md border-t border-border lg:hidden"
        aria-label="ناوبری موبایل"
      >
        <div className="grid grid-cols-5 h-16">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              route === 'dashboard' ? 'text-primary' : 'text-text-secondary'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[11px] font-medium">داشبورد</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('site-rag')}
            className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              route === 'site-rag' ? 'text-primary' : 'text-text-secondary'
            }`}
          >
            <GitBranch className="w-5 h-5" />
            <span className="text-[11px] font-medium">ایده و سایت</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('studio')}
            className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              route === 'studio' ? 'text-primary' : 'text-text-secondary'
            }`}
          >
            <FileEdit className="w-5 h-5" />
            <span className="text-[11px] font-medium">استودیو</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('publishing')}
            className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              route === 'publishing' ? 'text-primary' : 'text-text-secondary'
            }`}
          >
            <Send className="w-5 h-5" />
            <span className="text-[11px] font-medium">انتشار</span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-text-secondary cursor-pointer"
          >
            <Menu className="w-5 h-5" />
            <span className="text-[11px] font-medium">بیشتر</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
