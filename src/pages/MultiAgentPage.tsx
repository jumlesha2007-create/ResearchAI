import React, { useState } from 'react';
import {
  BookOpen,
  Database,
  SlidersHorizontal,
  Lightbulb,
  FlaskConical,
  BarChart3,
  ShieldCheck,
  FileText,
  Cpu,
  Play,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import { ResearchAgent } from '../types';
import {
  Card,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatusText,
  cn,
} from '../components/ui/Primitives';

const ICON_MAP: Record<ResearchAgent['iconKey'], React.FC<{ className?: string }>> = {
  book: BookOpen,
  database: Database,
  sliders: SlidersHorizontal,
  lightbulb: Lightbulb,
  flask: FlaskConical,
  chart: BarChart3,
  shield: ShieldCheck,
  file: FileText,
};

const ACCENT_RING = {
  blue: 'text-blue-600 bg-blue-500/12 border-blue-500/35 dark:text-blue-400',
  violet: 'text-violet-600 bg-violet-500/12 border-violet-500/35 dark:text-violet-400',
  cyan: 'text-cyan-600 bg-cyan-500/12 border-cyan-500/35 dark:text-cyan-400',
};

interface MultiAgentPageProps {
  agents: ResearchAgent[];
  onNotify: (title: string, description?: string) => void;
}

export function MultiAgentPage({ agents, onNotify }: MultiAgentPageProps) {
  const [selectedId, setSelectedId] = useState<string>(agents[0].id);
  const [playbackIdx, setPlaybackIdx] = useState<number>(0);

  const selectedAgent = agents.find((a) => a.id === selectedId) ?? agents[0];
  const SelectedIcon = ICON_MAP[selectedAgent.iconKey];

  const handleStepPlayback = () => {
    const nextIdx = (playbackIdx + 1) % agents.length;
    setPlaybackIdx(nextIdx);
    setSelectedId(agents[nextIdx].id);
    onNotify(
      `Handoff step ${nextIdx + 1} of ${agents.length}`,
      `AI Research Orchestrator routed context to ${agents[nextIdx].name}.`
    );
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Multi-Agent Collaboration Center"
        subtitle="Inspect how eight specialized research agents exchange literature, datasets, statistical diagnostics, and manuscript drafts through the central AI Research Orchestrator."
        action={
          <>
            <button
              type="button"
              onClick={() => {
                setPlaybackIdx(0);
                setSelectedId(agents[0].id);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset View
            </button>
            <button
              type="button"
              onClick={handleStepPlayback}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              Step Handoff
            </button>
          </>
        }
      />

      {/* Interactive Orchestration Canvas + Inspector */}
      <div className="grid gap-6 xl:grid-cols-12 items-stretch">
        <Card className="xl:col-span-8 p-4 sm:p-6 overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <SectionTitle
              title="Orchestration Topology"
              subtitle="Select any node to trace incoming and outgoing research context"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {agents.filter((a) => a.status !== 'Standby').length} active lanes · Step {playbackIdx + 1}/{agents.length}
            </span>
          </div>

          {/* Visual SVG + Node Graph */}
          <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#080B16]">
            {/* Subtle engineering coordinate grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(59,130,246,0.22) 1px, transparent 1px)',
                backgroundSize: '26px 26px',
              }}
            />

            {/* Animated SVG Connection Lines */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="edge-blue" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="edge-violet" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.7" />
                </linearGradient>
              </defs>

              {agents.map((agent) => {
                const isSelected = agent.id === selectedId;
                return (
                  <g key={`edge-${agent.id}`}>
                    {/* Base subtle track */}
                    <line
                      x1={agent.position.x}
                      y1={agent.position.y}
                      x2={50}
                      y2={50}
                      stroke={isSelected ? 'url(#edge-blue)' : 'rgba(148,163,184,0.28)'}
                      strokeWidth={isSelected ? '0.65' : '0.35'}
                    />
                    {/* Animated flowing pulse dash */}
                    <line
                      x1={agent.position.x}
                      y1={agent.position.y}
                      x2={50}
                      y2={50}
                      stroke={agent.accent === 'violet' ? '#8B5CF6' : agent.accent === 'cyan' ? '#22D3EE' : '#3B82F6'}
                      strokeWidth={isSelected ? '0.75' : '0.4'}
                      strokeDasharray="2.5 5"
                      className="animate-flow-line"
                      opacity={isSelected ? 1 : 0.65}
                    />
                  </g>
                );
              })}

              {/* Secondary peer-to-peer handoff edges */}
              {[
                ['ag-lit', 'ag-hyp'],
                ['ag-collect', 'ag-prep'],
                ['ag-hyp', 'ag-exp'],
                ['ag-prep', 'ag-stat'],
                ['ag-exp', 'ag-stat'],
                ['ag-stat', 'ag-val'],
                ['ag-val', 'ag-write'],
              ].map(([fromId, toId]) => {
                const from = agents.find((a) => a.id === fromId);
                const to = agents.find((a) => a.id === toId);
                if (!from || !to) return null;
                const active = selectedId === fromId || selectedId === toId;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={from.position.x}
                    y1={from.position.y}
                    x2={to.position.x}
                    y2={to.position.y}
                    stroke={active ? 'url(#edge-violet)' : 'rgba(148,163,184,0.18)'}
                    strokeWidth={active ? '0.48' : '0.25'}
                    strokeDasharray="1.8 3.2"
                    className={active ? 'animate-flow-line' : undefined}
                  />
                );
              })}
            </svg>

            {/* Central AI Research Orchestrator Node */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div className="flex flex-col items-center justify-center rounded-2xl border border-blue-500/50 bg-white/95 px-5 py-4 text-center shadow-[0_0_32px_rgba(59,130,246,0.22)] backdrop-blur-md dark:bg-[#111827]/95 dark:border-cyan-400/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm">
                  <Cpu className="h-5 w-5" />
                </div>
                <p className="mt-2 font-display text-xs font-bold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                  AI Research Orchestrator
                </p>
                <p className="mt-0.5 text-[10px] text-slate-500 dark:text-cyan-300/90 tabular-nums">
                  Routing 8 agents
                </p>
              </div>
            </div>

            {/* 8 Surrounding Agent Nodes */}
            {agents.map((agent) => {
              const Icon = ICON_MAP[agent.iconKey];
              const isSelected = agent.id === selectedId;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedId(agent.id)}
                  style={{
                    left: `${agent.position.x}%`,
                    top: `${agent.position.y}%`,
                  }}
                  className={cn(
                    'absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all duration-150 cursor-pointer backdrop-blur-sm',
                    isSelected
                      ? 'border-blue-500 bg-white shadow-lg ring-2 ring-blue-500/25 dark:border-cyan-400 dark:bg-[#161F33] scale-105'
                      : 'border-slate-200 bg-white/90 hover:border-blue-400/60 dark:border-slate-700/80 dark:bg-[#111827]/90 dark:hover:border-slate-500'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border',
                      ACCENT_RING[agent.accent]
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="hidden sm:block pr-1">
                    <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {agent.shortName}
                    </p>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {agent.progress}%
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Selected Agent Detail Inspector */}
        <Card className="xl:col-span-4 p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <div
              className={cn(
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                ACCENT_RING[selectedAgent.accent]
              )}
            >
              <SelectedIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <StatusText status={selectedAgent.status} />
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {selectedAgent.tasksCompleted} tasks
                </span>
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50">
                {selectedAgent.name}
              </h3>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {selectedAgent.role}
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0B0F1E] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Current Assignment
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {selectedAgent.progress}%
              </span>
            </div>
            <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
              {selectedAgent.currentTask}
            </p>
            <ProgressBar
              value={selectedAgent.progress}
              tone={selectedAgent.accent}
            />
          </div>

          <div className="flex-1">
            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-3">
              Activity History
            </h4>
            <ol className="space-y-3">
              {selectedAgent.history.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2.5 last:border-none dark:border-slate-800/70"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                      {entry.event}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {entry.target}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                    {entry.time}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            onClick={handleStepPlayback}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-700 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            Inspect Next Agent
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </Card>
      </div>

      {/* All 8 Agent Cards Grid */}
      <div className="space-y-4">
        <SectionTitle
          title="Specialized Research Agents"
          subtitle="All eight agents operate under human review checkpoints with logged handoffs"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {agents.map((agent) => {
            const Icon = ICON_MAP[agent.iconKey];
            const isSelected = agent.id === selectedId;
            return (
              <Card
                key={agent.id}
                onClick={() => setSelectedId(agent.id)}
                className={cn(
                  'p-5 flex flex-col justify-between gap-4',
                  isSelected && 'border-blue-500/60 dark:border-cyan-400/60'
                )}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg border',
                        ACCENT_RING[agent.accent]
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <StatusText status={agent.status} />
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {agent.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {agent.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {agent.currentTask}
                  </p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {agent.history.length} recent logs
                    </span>
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                      {agent.progress}%
                    </span>
                  </div>
                  <ProgressBar value={agent.progress} tone={agent.accent} />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
