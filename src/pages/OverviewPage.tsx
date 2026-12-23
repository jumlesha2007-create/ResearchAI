import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  FolderKanban,
  BookOpen,
  Network,
  FlaskConical,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Clock,
  MessageSquare,
} from 'lucide-react';
import {
  ActivityEvent,
  NavPage,
  ResearchAgent,
  ResearchProject,
} from '../types';
import { ASSETS, RESEARCH_ACTIVITY_SERIES } from '../data/mockData';
import {
  AnimatedNumber,
  Card,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatusText,
  cn,
} from '../components/ui/Primitives';

interface OverviewPageProps {
  projects: ResearchProject[];
  agents: ResearchAgent[];
  activities: ActivityEvent[];
  totalPapers: number;
  experimentsCompleted: number;
  isDark: boolean;
  onSelectProject: (projectId: string) => void;
  onNavigate: (page: NavPage) => void;
  onOpenAssistant: () => void;
}

export function OverviewPage({
  projects,
  agents,
  activities,
  totalPapers,
  experimentsCompleted,
  isDark,
  onSelectProject,
  onNavigate,
  onOpenAssistant,
}: OverviewPageProps) {
  const [range, setRange] = useState<'30d' | '90d' | '12m'>('30d');
  const chartData = RESEARCH_ACTIVITY_SERIES[range];

  const activeAgentsCount = agents.filter((a) => a.status !== 'Standby').length;
  const avgProgress = Math.round(
    projects.reduce((acc, p) => acc + p.progress, 0) / Math.max(1, projects.length)
  );

  const stats = [
    {
      label: 'Total Research Projects',
      value: projects.length,
      trend: '+2 this quarter',
      icon: FolderKanban,
      accent: 'text-blue-600 dark:text-blue-400',
      tint: 'from-blue-500/12 to-transparent',
      page: NavPage.Workspace,
    },
    {
      label: 'Research Papers Analyzed',
      value: totalPapers,
      trend: '+18.4% vs last mo',
      icon: BookOpen,
      accent: 'text-cyan-600 dark:text-cyan-400',
      tint: 'from-cyan-500/12 to-transparent',
      page: NavPage.Literature,
    },
    {
      label: 'Active AI Agents',
      value: activeAgentsCount,
      suffix: ` / ${agents.length}`,
      trend: 'Orchestrated',
      icon: Network,
      accent: 'text-violet-600 dark:text-violet-400',
      tint: 'from-violet-500/12 to-transparent',
      page: NavPage.Agents,
    },
    {
      label: 'Experiments Completed',
      value: experimentsCompleted,
      trend: '+9 since Nov',
      icon: FlaskConical,
      accent: 'text-emerald-600 dark:text-emerald-400',
      tint: 'from-emerald-500/12 to-transparent',
      page: NavPage.Experiments,
    },
    {
      label: 'Research Progress',
      value: avgProgress,
      suffix: '%',
      trend: 'Across active labs',
      icon: TrendingUp,
      accent: 'text-blue-600 dark:text-cyan-300',
      tint: 'from-blue-500/12 via-violet-500/5 to-transparent',
      page: NavPage.Reports,
    },
  ];

  const axisColor = isDark ? '#64748B' : '#64748B';
  const gridColor = isDark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.07)';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0D1221' : '#FFFFFF',
    borderColor: isDark ? '#1E2A44' : '#E2E8F0',
    borderRadius: '10px',
    fontSize: '12px',
    color: isDark ? '#F1F5F9' : '#0F172A',
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Welcome back, Researcher!"
        subtitle="Your intelligent scientific research command center."
        action={
          <>
            <button
              type="button"
              onClick={() => onNavigate(NavPage.Agents)}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Agent Hub
            </button>
            <button
              type="button"
              onClick={() => onNavigate(NavPage.Workspace)}
              className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Workspace
            </button>
          </>
        }
      />

      {/* 5 KPI Statistic Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.page)}
              className="group relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 dark:border-slate-800/90 dark:bg-[#111827] dark:hover:border-blue-500/40 cursor-pointer"
            >
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b opacity-80',
                  item.tint
                )}
              />
              <div className="relative flex items-center justify-between gap-2">
                <Icon className={cn('h-4 w-4 shrink-0', item.accent)} />
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="relative mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                <AnimatedNumber value={item.value} suffix={item.suffix} />
              </p>
              <p className="relative mt-1 text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                {item.label}
              </p>
              <p className="relative mt-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {item.trend}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Analytics Chart + AI Assistant Feature Card */}
      <div className="grid gap-6 xl:grid-cols-12 items-stretch">
        <Card className="xl:col-span-8 p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Research Activity Analytics
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Papers analyzed, synthesis notes compiled, and experiments finalized
              </p>
            </div>
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-[#0B0F1E] self-start sm:self-auto">
              {(['30d', '90d', '12m'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                    range === r
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  )}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[280px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradPapers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradSynth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="papers"
                  name="Papers Analyzed"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  fill="url(#gradPapers)"
                />
                <Area
                  type="monotone"
                  dataKey="syntheses"
                  name="Syntheses"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fill="url(#gradSynth)"
                />
                <Area
                  type="monotone"
                  dataKey="experiments"
                  name="Experiments"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  fill="url(#gradExp)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-3.5 text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Papers Analyzed
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              Syntheses
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Experiments
            </span>
          </div>
        </Card>

        {/* AI Research Assistant Card */}
        <div className="xl:col-span-4 relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-[#080B16] text-white flex flex-col justify-between min-h-[340px]">
          <img
            src={ASSETS.molecularHero}
            alt="Molecular protein lattice visualization"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B16] via-[#080B16]/75 to-[#080B16]/25" />

          <div className="relative p-6">
            <p className="text-xs font-medium text-cyan-300">
              AI Research Assistant
            </p>
            <h2 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight [text-wrap:balance]">
              Synthesize literature gaps and draft study protocols faster
            </h2>
          </div>

          <div className="relative p-6 pt-0 space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              Preview scripted scientific summaries across your solid-state electrolyte, CRISPR specificity, and climate forecasting workspaces.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Launch Assistant
              </button>
              <button
                type="button"
                onClick={() => onNavigate(NavPage.Hypothesis)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-white/15 transition-colors cursor-pointer"
              >
                Hypothesis Lab
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Research Projects + Research Progress + Activities */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Recent Projects */}
        <Card className="xl:col-span-7 p-5 sm:p-6">
          <SectionTitle
            title="Recent Research Projects"
            subtitle="Active investigations and latest completion checkpoints"
            action={
              <button
                type="button"
                onClick={() => onNavigate(NavPage.Workspace)}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-500 dark:text-cyan-400 cursor-pointer"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            }
          />

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
            {projects.map((project) => (
              <div
                key={project.id}
                className="py-4 first:pt-2 last:pb-0 flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 max-w-xl leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProject(project.id);
                      onNavigate(NavPage.Workspace);
                    }}
                    className="self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Project
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusText status={project.status} />
                    <span aria-hidden="true">·</span>
                    <span>{project.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3 w-3" />
                      {project.lastUpdated}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                    {project.progress}%
                  </span>
                </div>

                <ProgressBar
                  value={project.progress}
                  tone={
                    project.progress === 100
                      ? 'emerald'
                      : project.progress >= 80
                      ? 'violet'
                      : 'blue'
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Right column: Research Progress breakdown + Recent Activities */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          <Card className="p-5 sm:p-6">
            <SectionTitle
              title="Research Progress by Stage"
              subtitle="Aggregate completion across active studies"
            />
            <div className="mt-4 space-y-3.5">
              {[
                { label: 'Literature Review', pct: 100, tone: 'emerald' as const },
                { label: 'Dataset Preparation', pct: 94, tone: 'cyan' as const },
                { label: 'Hypothesis & Design', pct: 86, tone: 'violet' as const },
                { label: 'Statistical Analysis', pct: 68, tone: 'blue' as const },
                { label: 'Report Generation', pct: 45, tone: 'violet' as const },
              ].map((stage) => (
                <div key={stage.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {stage.label}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {stage.pct}%
                    </span>
                  </div>
                  <ProgressBar value={stage.pct} tone={stage.tone} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 sm:p-6 flex-1">
            <SectionTitle
              title="Recent Activities"
              subtitle="Latest investigator and agent milestones"
            />
            <ol className="mt-4 space-y-4">
              {activities.map((event) => (
                <li key={event.id} className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500/80 dark:bg-cyan-400/80" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {event.actor}
                      </span>{' '}
                      {event.action}{' '}
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {event.subject}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {event.category} · {event.timestamp}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}
