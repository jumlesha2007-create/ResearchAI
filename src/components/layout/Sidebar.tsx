import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  BookOpen,
  FileText,
  Database,
  Lightbulb,
  FlaskConical,
  BarChart3,
  Network,
  FileSpreadsheet,
  Library,
  Users,
  Settings,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  CreditCard,
  X,
} from 'lucide-react';
import { NavPage } from '../../types';
import { ASSETS, NAV_LABELS } from '../../data/mockData';
import { Avatar, cn } from '../ui/Primitives';

const NAV_GROUPS: Array<{
  heading: string;
  items: Array<{ id: NavPage; icon: React.FC<{ className?: string }> }>;
}> = [
  {
    heading: 'Core',
    items: [
      { id: NavPage.Overview, icon: LayoutDashboard },
      { id: NavPage.Workspace, icon: FolderKanban },
      { id: NavPage.Agents, icon: Network },
    ],
  },
  {
    heading: 'Discovery',
    items: [
      { id: NavPage.Literature, icon: BookOpen },
      { id: NavPage.Papers, icon: FileText },
      { id: NavPage.Datasets, icon: Database },
      { id: NavPage.Hypothesis, icon: Lightbulb },
    ],
  },
  {
    heading: 'Analysis',
    items: [
      { id: NavPage.Experiments, icon: FlaskConical },
      { id: NavPage.Statistics, icon: BarChart3 },
      { id: NavPage.Reports, icon: FileSpreadsheet },
    ],
  },
  {
    heading: 'Organization',
    items: [
      { id: NavPage.Knowledge, icon: Library },
      { id: NavPage.Team, icon: Users },
      { id: NavPage.Settings, icon: Settings },
    ],
  },
];

function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="8" fill="url(#rai-grad)" />
      <path
        d="M8.5 18.5L14 7.5L19.5 18.5M10.8 15H17.2"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="20.5" r="1.5" fill="#22D3EE" />
      <defs>
        <linearGradient id="rai-grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface SidebarProps {
  activePage: NavPage;
  onSelectPage: (page: NavPage) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSubscription: () => void;
  onOpenHelp: () => void;
}

export function Sidebar({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSubscription,
  onOpenHelp,
}: SidebarProps) {
  const handleSelect = (page: NavPage) => {
    onSelectPage(page);
    onCloseMobile();
  };

  const sidebarBody = (isMobile: boolean) => {
    const narrow = collapsed && !isMobile;

    return (
      <div className="flex h-full flex-col bg-white dark:bg-[#0B0F1E] border-r border-slate-200 dark:border-slate-800/80">
        {/* Top brand header */}
        <div
          className={cn(
            'flex h-16 shrink-0 items-center border-b border-slate-200/80 dark:border-slate-800/80',
            narrow ? 'justify-center px-2' : 'justify-between px-4'
          )}
        >
          <button
            type="button"
            onClick={() => handleSelect(NavPage.Overview)}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg cursor-pointer"
          >
            <BrandMark />
            {!narrow && (
              <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap">
                ResearchAI
              </span>
            )}
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !narrow && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Expand button when collapsed */}
        {narrow && !isMobile && (
          <div className="flex justify-center py-2 border-b border-slate-200/60 dark:border-slate-800/60">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Nav items */}
        <nav
          className={cn(
            'flex-1 overflow-y-auto py-3',
            narrow ? 'px-2 space-y-2' : 'px-3 space-y-4'
          )}
          aria-label="Main navigation"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-0.5">
              {!narrow && (
                <p className="px-2.5 pb-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  {group.heading}
                </p>
              )}
              {group.items.map(({ id, icon: Icon }) => {
                const isActive = activePage === id;
                const label = NAV_LABELS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelect(id)}
                    title={narrow ? label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'group flex w-full items-center rounded-lg text-[13px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                      narrow ? 'justify-center p-2.5' : 'gap-2.5 px-2.5 py-2',
                      isActive
                        ? 'bg-blue-600/12 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-colors',
                        isActive
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200'
                      )}
                    />
                    {!narrow && (
                      <span className="truncate whitespace-nowrap">{label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom utilities: subscription, help, profile */}
        <div className="shrink-0 border-t border-slate-200/80 p-3 dark:border-slate-800/80 space-y-2">
          {!narrow ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onOpenSubscription();
                  onCloseMobile();
                }}
                className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#111827] cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Academic Lab Plan
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    4 / 10 seats · Renews Jan 14
                  </p>
                </div>
                <CreditCard className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenHelp();
                  onCloseMobile();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100 transition-colors cursor-pointer"
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                <span className="whitespace-nowrap">Help & Support</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelect(NavPage.Settings)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <Avatar
                  src={ASSETS.leadAvatar}
                  initials="EV"
                  name="Dr. Elena Vance"
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Dr. Elena Vance
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    Principal Investigator
                  </p>
                </div>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={onOpenHelp}
                title="Help & Support"
                aria-label="Help & Support"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelect(NavPage.Settings)}
                title="Dr. Elena Vance — Settings"
                className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
              >
                <Avatar
                  src={ASSETS.leadAvatar}
                  initials="EV"
                  name="Dr. Elena Vance"
                  size="sm"
                />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 h-screen sticky top-0 transition-[width] duration-200 ease-out z-30',
          collapsed ? 'w-[68px]' : 'w-[252px]'
        )}
      >
        {sidebarBody(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative h-full w-[268px] max-w-[85vw] shadow-2xl">
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
