import { useEffect, useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import type {
  AppRoute,
  AppState,
  ProjectId,
  RagIdea,
  ServiceOrder,
  StudioDocument,
} from './types';
import { ASSETS, INITIAL_APP_STATE } from './data/initialData';
import { formatPersianNumber, toPersianDigits } from './utils/format';
import { AppShell } from './components/AppShell';
import { LandingPage } from './components/LandingPage';
import { UnifiedDashboard } from './components/UnifiedDashboard';
import { SiteStructureRag } from './components/SiteStructureRag';
import { KeywordsCatalogHub } from './components/KeywordsCatalogHub';
import { GeoContentStudio } from './components/GeoContentStudio';
import { NativePublishingQueue } from './components/NativePublishingQueue';
import { CustomServicesOrder } from './components/CustomServicesOrder';
import { AdminPanel } from './components/AdminPanel';

const STORAGE_KEY = 'geoseox_app_state_v1';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return { ...INITIAL_APP_STATE, ...parsed };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('landing');
  const [dashboardStep, setDashboardStep] = useState<number>(4);
  const [adminTab, setAdminTab] = useState<'customers' | 'orders' | 'team' | 'reports'>('customers');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const addActivity = (prev: AppState, text: string) => [
    {
      id: `act-${Date.now()}`,
      text,
      timeAgo: 'همین لحظه',
    },
    ...prev.activities.slice(0, 7),
  ];

  const handleNavigate = (target: AppRoute, options?: { dashboardStep?: number }) => {
    if (options?.dashboardStep) {
      setDashboardStep(options.dashboardStep);
    }
    setSearchQuery('');
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchProject = (id: ProjectId) => {
    setState((prev) => ({
      ...prev,
      activeProjectId: id,
      siteType: prev.projects[id].siteType,
    }));
    notify(`پروژه فعال به «${state.projects[id].name}» تغییر کرد.`);
  };

  const handleOpenStudioWithTopic = (topicTitle: string, coverImage?: string) => {
    setState((prev) => ({
      ...prev,
      studioDoc: {
        ...prev.studioDoc,
        id: `doc-${Date.now()}`,
        title: topicTitle,
        coverImage: coverImage || prev.studioDoc.coverImage,
        lastSavedText: 'آماده برای ویرایش',
      },
    }));
    handleNavigate('studio');
  };

  const handleGenerateFromIdea = (idea: RagIdea) => {
    setState((prev) => ({
      ...prev,
      studioDoc: {
        ...prev.studioDoc,
        id: `doc-${idea.id}`,
        title: idea.title,
        intent: idea.intent,
        keywords: idea.keywords,
        coverImage: idea.coverImage,
        coverFilename:
          idea.coverImage === ASSETS.laptopGuideCover
            ? 'laptop_guide_cover.jpg'
            : 'studio_cover_rag.jpg',
        directAnswer: idea.directAnswer,
        bodyParagraph: idea.body,
        markdownBody: `# ${idea.title}\n\n> **پاسخ مستقیم (GEO):** ${idea.directAnswer}\n\n${idea.body}`,
        links: idea.internalLinks.map((lnk, idx) => ({
          id: `l-idea-${idx}`,
          title: lnk,
          path: lnk,
          score: idx === 0 ? '96%' : '89%',
          checked: true,
        })),
        lastSavedText: 'بارگذاری‌شده از ایده‌ساز RAG',
      },
      activities: addActivity(prev, `ایجاد پیش‌نویس جدید در استودیو از ایده «${idea.title}»`),
    }));
    handleNavigate('studio');
  };

  const handleSaveToQueue = (doc: StudioDocument) => {
    setState((prev) => {
      const nextQueueItem = {
        id: `q-${Date.now()}`,
        title: doc.title,
        platform: 'WordPress REST API',
        scheduledAt: 'Today, 20:00',
        status: 'ready' as const,
        attempts: '۰',
        note: 'در صف زمان‌بندی',
      };
      return {
        ...prev,
        queue: [nextQueueItem, ...prev.queue],
        activities: addActivity(prev, `ذخیره مقاله «${doc.title}» در صف انتشار داخلی`),
      };
    });
    notify('مقاله با موفقیت به صف انتشار اضافه شد.');
    handleNavigate('publishing');
  };

  const handlePublishNow = (doc: StudioDocument) => {
    setState((prev) => {
      const activeProj = prev.projects[prev.activeProjectId];
      const slug = doc.slug || 'new-geo-article';
      const nextQueueItem = {
        id: `q-${Date.now()}`,
        title: doc.title,
        platform: 'WordPress REST API',
        scheduledAt: 'همین لحظه',
        status: 'published' as const,
        attempts: '۱',
        targetUrl: `${activeProj.domain}/blog/${slug}`,
      };
      return {
        ...prev,
        projects: {
          ...prev.projects,
          [prev.activeProjectId]: {
            ...activeProj,
            quotaUsed: Math.min(activeProj.quotaUsed + 1, activeProj.quotaTotal),
          },
        },
        queue: [nextQueueItem, ...prev.queue],
        activities: addActivity(prev, `انتشار فوری مقاله «${doc.title}» روی ${activeProj.domain}`),
      };
    });
    notify('مقاله با موفقیت روی سایت منتشر شد.');
    handleNavigate('publishing');
  };

  const handleRunQueueManually = () => {
    setState((prev) => {
      const activeProj = prev.projects[prev.activeProjectId];
      let updatedCount = 0;
      const nextQueue = prev.queue.map((item) => {
        if (item.status === 'ready' || item.status === 'sending') {
          updatedCount += 1;
          return {
            ...item,
            status: 'published' as const,
            attempts: '۱',
            note: undefined,
            targetUrl: `${activeProj.domain}/blog/post-${item.id.slice(-3)}`,
          };
        }
        return item;
      });
      return {
        ...prev,
        queue: nextQueue,
        activities:
          updatedCount > 0
            ? addActivity(
                prev,
                `اجرای دستی صف انتشار: ${toPersianDigits(updatedCount)} مورد منتشر شد`
              )
            : prev.activities,
      };
    });
    notify('صف انتشار اجرا شد و موارد آماده با موفقیت منتشر شدند.');
  };

  const handleRetryQueueItem = (id: string) => {
    setState((prev) => {
      const activeProj = prev.projects[prev.activeProjectId];
      return {
        ...prev,
        queue: prev.queue.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'published' as const,
                attempts: '۱',
                errorMessage: undefined,
                targetUrl: `${activeProj.domain}/products/nvidia-h100`,
              }
            : item
        ),
        activities: addActivity(prev, 'تلاش مجدد ارسال ناموفق انجام و با موفقیت منتشر شد'),
      };
    });
    notify('مورد ناموفق با موفقیت منتشر شد.');
  };

  const handleSubmitOrder = (
    payload: Omit<
      ServiceOrder,
      'id' | 'code' | 'status' | 'statusLabel' | 'deliveryLabel' | 'createdAt'
    >
  ): ServiceOrder => {
    const num = 89 + state.orders.length;
    const newOrder: ServiceOrder = {
      ...payload,
      id: `ord-${Date.now()}`,
      code: `GSX-1405-${num}`,
      status: 'pending',
      statusLabel: 'در انتظار بررسی',
      deliveryLabel: 'بررسی اولیه',
      createdAt: 'همین لحظه',
    };
    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      activities: addActivity(
        prev,
        `ثبت سفارش جدید خدمات اختصاصی (${newOrder.code}) توسط ${newOrder.brandName}`
      ),
    }));
    notify(`سفارش شما با کد ${newOrder.code} ثبت شد.`);
    return newOrder;
  };

  const handleApproveOrder = (orderId: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              status: 'approved' as const,
              statusLabel: 'تایید شده — در حال اجرا',
              deliveryLabel: 'پیش‌فاکتور ارسال شد',
            }
          : ord
      ),
      activities: addActivity(prev, 'تایید سفارش و ارسال پیش‌فاکتور در پنل مدیریت'),
    }));
    notify('سفارش تأیید شد و پیش‌فاکتور ارسال گردید.');
  };

  const handleAddTeamMember = (name: string, roleSummary: string, badge: string) => {
    const parts = name.split(' ');
    const initials = parts.length >= 2 ? `${parts[0][0]}‌${parts[1][0]}` : name.slice(0, 2);
    const badgeColor =
      badge === 'فنی و اتصال'
        ? 'violet'
        : badge === 'پشتیبانی'
          ? 'warning'
          : badge === 'مدیر کل'
            ? 'primary'
            : 'teal';
    setState((prev) => ({
      ...prev,
      team: [
        ...prev.team,
        {
          id: `tm-${Date.now()}`,
          name,
          initials,
          roleSummary,
          badge,
          badgeColor,
        },
      ],
      activities: addActivity(prev, `افزودن همکار جدید (${name}) با نقش ${badge}`),
    }));
    notify(`همکار جدید «${name}» به تیم اضافه شد.`);
  };

  const activeProject = state.projects[state.activeProjectId];

  const toastEl = toast ? (
    <div
      role="status"
      className="fixed bottom-20 lg:bottom-6 left-4 z-50 bg-text-primary text-white px-4 py-2.5 rounded-xl card-elevated-lg flex items-center gap-2 text-[13px] font-medium"
    >
      <CheckCircle2 className="w-4 h-4 text-[#5EEAD4] shrink-0" />
      <span>{toast}</span>
    </div>
  ) : null;

  if (route === 'landing') {
    return (
      <>
        <LandingPage onNavigate={handleNavigate} />
        {toastEl}
      </>
    );
  }

  if (route === 'studio') {
    return (
      <>
        <GeoContentStudio
          doc={state.studioDoc}
          onUpdateDoc={(next) => setState((prev) => ({ ...prev, studioDoc: next }))}
          onBackToDashboard={() => handleNavigate('dashboard', { dashboardStep: 4 })}
          onSaveToQueue={handleSaveToQueue}
          onPublishNow={handlePublishNow}
          onNotify={notify}
        />
        {toastEl}
      </>
    );
  }

  const shellMeta = (() => {
    switch (route) {
      case 'dashboard':
        return {
          title: 'میز کار جئوسئو‌ایکس',
          badgeText: state.siteType,
          badgeTone: 'primary' as const,
          sidebarVariant: 'dashboard' as const,
        };
      case 'site-rag':
        return {
          title: 'نقشه سایت و ایده‌ساز RAG',
          badgeText: 'حالت وبلاگ',
          badgeTone: 'primary' as const,
          showSearch: true,
          showNotifications: true,
          searchPlaceholder: 'جست‌وجو در مقالات، کلیدواژه‌ها...',
        };
      case 'hub':
        return {
          title: 'کلیدواژه‌ها و کاتالوگ',
          badgeText: 'حالت دوگانه',
          badgeTone: 'primary' as const,
          showSearch: true,
          showNotifications: true,
          searchPlaceholder: 'جست‌وجو در کلیدواژه‌ها یا SKU...',
        };
      case 'publishing':
        return {
          title: 'صف انتشار داخلی و اتصالات مستقیم',
          badgeText: 'انتشار خودکار',
          badgeTone: 'teal' as const,
          showSearch: true,
          showNotifications: true,
          searchPlaceholder: 'جست‌وجو در صف انتشار...',
          statusCardTitle: 'زمان‌بند داخلی فعال',
          statusCardSubtitle: 'ارسال خودکار سر ساعت',
        };
      case 'services':
        return {
          title: 'خدمات اختصاصی و ثبت سفارش',
          badgeText: 'طراحی و پیاده‌سازی سفارشی',
          badgeTone: 'violet' as const,
          sidebarVariant: 'services' as const,
          statusCardTitle: 'پاسخ‌گویی تیم فنی',
          statusCardSubtitle: 'کمتر از ۲ ساعت کاری',
          statusCardTone: 'violet' as const,
          headerAction: (
            <button
              type="button"
              onClick={() => {
                setAdminTab('orders');
                handleNavigate('admin');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface hover:bg-surface-subtle text-text-primary font-medium text-[12px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>مشاهده سفارش‌ها</span>
            </button>
          ),
        };
      case 'admin':
      default:
        return {
          title: 'پنل مدیریت و اشتراک‌ها',
          badgeText: 'نمای یکپارچه مدیریت',
          badgeTone: 'teal' as const,
          sidebarVariant: 'admin' as const,
          statusCardTitle: 'سرویس انتشار خودکار پایدار',
          statusCardSubtitle: '۹۸.۴٪ موفقیت ارسال',
          headerAction: (
            <button
              type="button"
              onClick={() => handleNavigate('services')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-medium text-[12px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>ثبت سفارش جدید</span>
            </button>
          ),
        };
    }
  })();

  return (
    <>
      <AppShell
        route={route}
        onNavigate={handleNavigate}
        title={shellMeta.title}
        badgeText={shellMeta.badgeText}
        badgeTone={shellMeta.badgeTone}
        activeProject={activeProject}
        projects={state.projects}
        onSwitchProject={handleSwitchProject}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder={shellMeta.searchPlaceholder}
        showSearch={shellMeta.showSearch}
        showNotifications={shellMeta.showNotifications}
        activities={state.activities}
        sidebarVariant={shellMeta.sidebarVariant}
        activeDashboardStep={dashboardStep}
        statusCardTitle={shellMeta.statusCardTitle}
        statusCardSubtitle={shellMeta.statusCardSubtitle}
        statusCardTone={shellMeta.statusCardTone}
        headerAction={shellMeta.headerAction}
      >
        {route === 'dashboard' && (
          <UnifiedDashboard
            activeStep={dashboardStep}
            onStepChange={setDashboardStep}
            siteType={state.siteType}
            onSiteTypeChange={(type) => {
              setState((prev) => ({ ...prev, siteType: type }));
              notify(`نوع سایت روی «${type}» تنظیم شد.`);
            }}
            brandBook={state.brandBook}
            onUpdateBrandBook={(next) => setState((prev) => ({ ...prev, brandBook: next }))}
            keywords={state.keywords}
            folders={state.folders}
            onAddFolder={(title) => {
              setState((prev) => ({
                ...prev,
                folders: [
                  ...prev.folders,
                  {
                    id: `f-${Date.now()}`,
                    title: `پوشه اصلی: ${title}`,
                    coverageLabel: 'جدید (نیاز به تکمیل)',
                    coverageLevel: 'warning',
                    pagesCount: 1,
                    subFolders: [
                      {
                        id: `sf-${Date.now()}`,
                        title: `زیرمجموعه: ${title}`,
                        status: 'needs-content',
                        keywordsCount: 3,
                        summary:
                          'این پوشه به‌تازگی اضافه شده است. برای تکمیل آن یک مقاله ستونی ایجاد کنید.',
                        items: [
                          {
                            id: `it-${Date.now()}`,
                            type: 'pillar',
                            title: `راهنمای جامع ${title}`,
                            status: 'needs-content',
                          },
                        ],
                      },
                    ],
                  },
                ],
                activities: addActivity(prev, `ایجاد پوشه موضوعی جدید «${title}»`),
              }));
              notify(`پوشه «${title}» به درخت موضوعی اضافه شد.`);
            }}
            onAddPillar={(folderId, subFolderId, title) => {
              setState((prev) => ({
                ...prev,
                folders: prev.folders.map((f) =>
                  f.id !== folderId
                    ? f
                    : {
                        ...f,
                        subFolders: f.subFolders.map((s) =>
                          s.id !== subFolderId
                            ? s
                            : {
                                ...s,
                                items: [
                                  ...s.items,
                                  {
                                    id: `it-${Date.now()}`,
                                    type: 'pillar' as const,
                                    title,
                                    status: 'needs-content' as const,
                                  },
                                ],
                              }
                        ),
                      }
                ),
                activities: addActivity(prev, `افزودن محتوای ستونی «${title}»`),
              }));
              notify(`محتوای ستونی «${title}» اضافه شد.`);
            }}
            wpEndpoint={activeProject.wpEndpoint}
            autoPublishActive={state.autoPublishActive}
            onToggleAutoPublish={() => {
              setState((prev) => ({
                ...prev,
                autoPublishActive: !prev.autoPublishActive,
              }));
              notify(
                state.autoPublishActive
                  ? 'ارسال خودکار موقتاً متوقف شد.'
                  : 'ارسال خودکار با موفقیت فعال شد.'
              );
            }}
            onNavigate={handleNavigate}
            onOpenStudioWithTopic={handleOpenStudioWithTopic}
            onNotify={notify}
          />
        )}

        {route === 'site-rag' && (
          <SiteStructureRag
            pagesSynced={activeProject.pagesSynced}
            lastSyncTime={state.lastSyncTime}
            onSyncSite={() => {
              const now = new Date();
              const hh = String(now.getHours()).padStart(2, '0');
              const mm = String(now.getMinutes()).padStart(2, '0');
              setState((prev) => ({
                ...prev,
                projects: {
                  ...prev.projects,
                  [prev.activeProjectId]: {
                    ...prev.projects[prev.activeProjectId],
                    pagesSynced: prev.projects[prev.activeProjectId].pagesSynced + 3,
                  },
                },
                lastSyncTime: `امروز، ساعت ${toPersianDigits(`${hh}:${mm}`)} به وقت تهران`,
                activities: addActivity(prev, 'همگام‌سازی مجدد حافظه هوشمند سایت با سرچ کنسول'),
              }));
              notify('ساختار سایت و صفحات جدید با موفقیت همگام‌سازی شدند.');
            }}
            ideas={state.ragIdeas}
            searchQuery={searchQuery}
            onGenerateFromIdea={handleGenerateFromIdea}
          />
        )}

        {route === 'hub' && (
          <KeywordsCatalogHub
            keywords={state.keywords}
            gscOpportunities={state.gscOpportunities}
            catalogProducts={state.catalogProducts}
            globalSearch={searchQuery}
            onToggleKeywordSelect={(id) =>
              setState((prev) => ({
                ...prev,
                keywords: prev.keywords.map((k) =>
                  k.id === id ? { ...k, selected: !k.selected } : k
                ),
              }))
            }
            onToggleAllKeywords={(checked) =>
              setState((prev) => ({
                ...prev,
                keywords: prev.keywords.map((k) => ({ ...k, selected: checked })),
              }))
            }
            onExpandWithAI={() => {
              setState((prev) => ({
                ...prev,
                keywords: [
                  {
                    id: `kw-ai-${Date.now()}`,
                    keyword: 'بهترین لپ‌تاپ برای هوش مصنوعی و یادگیری ماشین',
                    volume: 4100,
                    volumeDisplay: formatPersianNumber(4100),
                    difficultyLabel: 'متوسط (۳۹)',
                    difficultyLevel: 'medium',
                    intent: 'تجاری',
                    category: 'لپ‌تاپ > تخصصی و AI',
                    status: 'پیشنهاد AI',
                    statusLevel: 'ready',
                    selected: false,
                    source: 'google',
                  },
                  ...prev.keywords,
                ],
                activities: addActivity(prev, 'افزودن کلیدواژه پیشنهادی جدید با هوش مصنوعی'),
              }));
              notify('یک کلیدواژه پربازده جدید توسط هوش مصنوعی پیشنهاد و اضافه شد.');
            }}
            onClusterSelected={() => {
              const selectedCount = state.keywords.filter((k) => k.selected).length;
              setState((prev) => ({
                ...prev,
                keywords: prev.keywords.map((k) =>
                  k.selected
                    ? { ...k, status: 'خوشه‌بندی‌شده', statusLevel: 'done' as const }
                    : k
                ),
                activities: addActivity(
                  prev,
                  `خوشه‌بندی هوشمند ${toPersianDigits(selectedCount || 1)} کلیدواژه با RAG`
                ),
              }));
              notify(
                selectedCount > 0
                  ? `${toPersianDigits(selectedCount)} کلیدواژه انتخاب‌شده خوشه‌بندی شدند.`
                  : 'تمام کلیدواژه‌ها بررسی و با درخت موضوعی همگام شدند.'
              );
            }}
            onImportKeywords={(lines) => {
              setState((prev) => ({
                ...prev,
                keywords: [
                  ...lines.map((line, idx) => ({
                    id: `kw-imp-${Date.now()}-${idx}`,
                    keyword: line,
                    volume: 1200 + idx * 450,
                    volumeDisplay: formatPersianNumber(1200 + idx * 450),
                    difficultyLabel: 'آسان (۲۸)',
                    difficultyLevel: 'easy' as const,
                    intent: 'اطلاعاتی' as const,
                    category: 'واردشده (CSV)',
                    status: 'در انتظار تحلیل',
                    statusLevel: 'pending' as const,
                    selected: false,
                    source: 'manual' as const,
                  })),
                  ...prev.keywords,
                ],
              }));
              notify(`${toPersianDigits(lines.length)} کلیدواژه جدید وارد جدول شد.`);
            }}
            onOpenStudioWithTopic={handleOpenStudioWithTopic}
          />
        )}

        {route === 'publishing' && (
          <NativePublishingQueue
            wpEndpoint={activeProject.wpEndpoint}
            queue={state.queue}
            dailyQuota={state.dailyQuota}
            scheduleSlots={state.scheduleSlots}
            searchQuery={searchQuery}
            onDailyQuotaChange={(val) => setState((prev) => ({ ...prev, dailyQuota: val }))}
            onRunQueueManually={handleRunQueueManually}
            onRetryItem={handleRetryQueueItem}
            onNotify={notify}
          />
        )}

        {route === 'services' && (
          <CustomServicesOrder
            onSubmitOrder={handleSubmitOrder}
            onGoToAdminOrders={() => {
              setAdminTab('orders');
              handleNavigate('admin');
            }}
          />
        )}

        {route === 'admin' && (
          <AdminPanel
            initialTab={adminTab}
            customers={state.customers}
            orders={state.orders}
            team={state.team}
            activities={state.activities}
            onApproveOrder={handleApproveOrder}
            onAddTeamMember={handleAddTeamMember}
            onGoToServices={() => handleNavigate('services')}
          />
        )}
      </AppShell>
      {toastEl}
    </>
  );
}
