import React, { useMemo, useState } from 'react';
import {
  Search,
  ArrowRight,
  BookOpen,
  Database,
  FolderKanban,
  Network,
  Send,
  X,
  Check,
} from 'lucide-react';
import {
  DatasetRecord,
  NavPage,
  ResearchAgent,
  ResearchPaper,
  ResearchProject,
} from '../../types';
import { Modal, cn } from '../ui/Primitives';

export function GlobalSearchModal({
  open,
  onClose,
  projects,
  papers,
  datasets,
  agents,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  projects: ResearchProject[];
  papers: ResearchPaper[];
  datasets: DatasetRecord[];
  agents: ResearchAgent[];
  onNavigate: (page: NavPage) => void;
}) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: Array<{
      id: string;
      label: string;
      meta: string;
      page: NavPage;
      icon: React.FC<{ className?: string }>;
    }> = [
      ...projects.map((p) => ({
        id: p.id,
        label: p.title,
        meta: `Project · ${p.domain}`,
        page: NavPage.Workspace,
        icon: FolderKanban,
      })),
      ...papers.map((p) => ({
        id: p.id,
        label: p.title,
        meta: `Paper · ${p.year} · ${p.journal}`,
        page: NavPage.Literature,
        icon: BookOpen,
      })),
      ...datasets.map((d) => ({
        id: d.id,
        label: d.name,
        meta: `Dataset · ${d.format} · ${d.rows.toLocaleString()} rows`,
        page: NavPage.Datasets,
        icon: Database,
      })),
      ...agents.map((a) => ({
        id: a.id,
        label: a.name,
        meta: `Agent · ${a.status}`,
        page: NavPage.Agents,
        icon: Network,
      })),
    ];

    if (!q) return list.slice(0, 8);
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [query, projects, papers, datasets, agents]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search ResearchAI"
      subtitle="Filter projects, papers, datasets, and specialized agents across your workspace."
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a title, DOI, dataset name, or domain..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-72 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No matching records for “{query}”.
            </p>
          ) : (
            results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.page}-${item.id}`}
                  type="button"
                  onClick={() => {
                    onNavigate(item.page);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {item.label}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </Modal>
  );
}

export function DocumentationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Platform Documentation"
      subtitle="Quick reference guide for the ResearchAI frontend demonstration workspace."
    >
      <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <div>
          <h4 className="font-display font-semibold text-slate-900 dark:text-slate-100">
            01. Seven-Stage Research Workflow
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Navigate to Research Workspace to inspect or create projects. Each study advances across Literature Review, Dataset Preparation, Hypothesis Formulation, Experimental Design, Statistical Analysis, Result Validation, and Research Report Generation.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-slate-900 dark:text-slate-100">
            02. Multi-Agent Collaboration Graph
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Select any of the eight specialized nodes orbiting the AI Research Orchestrator to inspect current assignments, progress percentages, and handoff activity logs. Use the playback control to preview step-by-step coordination.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-slate-900 dark:text-slate-100">
            03. Keyboard Shortcuts & Theme Switching
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Press <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">⌘K</kbd> or <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700">Ctrl+K</kbd> anytime to open global search. Use the sun/moon icon in the top navigation bar to switch cleanly between Dark Navy and Light Lab themes.
          </p>
        </div>
        <div className="rounded-lg border border-blue-500/25 bg-blue-50/60 p-3.5 text-xs text-blue-900 dark:bg-blue-500/10 dark:text-blue-200">
          This interface is a frontend-only demonstration using curated scientific sample data. No external APIs, databases, or live agent computations are executed.
        </div>
      </div>
    </Modal>
  );
}

export function SubscriptionModal({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: (title: string, description?: string) => void;
}) {
  const plans = [
    {
      name: 'Individual Researcher',
      price: '$0',
      cadence: 'per month',
      desc: 'For independent scholars exploring structured literature reviews.',
      features: ['3 active projects', '100 papers indexed', 'CSV preview & charts'],
      current: false,
    },
    {
      name: 'Academic Lab Plan',
      price: '$49',
      cadence: 'per lab / month',
      desc: 'For university research groups collaborating across experiments.',
      features: ['Unlimited projects', '8 specialized agent lanes', 'Shared team workspace (10 seats)'],
      current: true,
    },
    {
      name: 'Institutional Enterprise',
      price: 'Custom',
      cadence: 'annual license',
      desc: 'For multi-department institutes requiring governance & SSO.',
      features: ['Unlimited seats & archives', 'Custom compliance exports', 'Dedicated onboarding'],
      current: false,
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Subscription & Lab Seats"
      subtitle="Demonstration billing overview for Dr. Elena Vance's workspace."
      maxWidth="max-w-3xl"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              'flex flex-col rounded-xl border p-4',
              plan.current
                ? 'border-blue-500/60 bg-blue-500/5 dark:bg-blue-500/10'
                : 'border-slate-200 dark:border-slate-800'
            )}
          >
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {plan.name}
            </p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {plan.price}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {plan.cadence}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {plan.desc}
            </p>
            <ul className="mt-4 flex-1 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                onNotify(
                  plan.current ? 'Current Plan Active' : `Previewed ${plan.name}`,
                  'Billing actions are simulated in this frontend demonstration.'
                );
                onClose();
              }}
              className={cn(
                'mt-5 w-full rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer',
                plan.current
                  ? 'border border-blue-500/40 text-blue-700 dark:text-cyan-300'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              )}
            >
              {plan.current ? 'Current Plan' : 'Select Plan'}
            </button>
          </div>
        ))}
      </div>
    </Modal>
  );
}

export function HelpModal({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: (title: string, description?: string) => void;
}) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onNotify('Support request recorded', 'Demo confirmation — our team typically replies within 24 hours.');
    setMessage('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Help & Support"
      subtitle="Contact the workspace support desk or send product feedback."
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            How can we help?
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe a workflow question, dataset formatting issue, or feedback..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            Send Message
          </button>
        </div>
      </form>
    </Modal>
  );
}

/** Frontend-only interactive slide-over drawer for the AI Research Assistant card */
export function AssistantDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'assistant' | 'user'; text: string }>>([
    {
      role: 'assistant',
      text: 'Demonstration Assistant ready. Select a research prompt below to preview structured synthesis output (no live AI API calls are made).',
    },
  ]);

  const suggestions = [
    'Summarize LLZO grain-boundary gaps',
    'Draft ANOVA interpretation notes',
    'List control variables for CRISPR assay',
  ];

  const sendPrompt = (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    let reply =
      'Based on your active workspace metadata, I recommend cross-referencing the 142 indexed citations against Batch #14 residuals and logging version v4.1 before exporting the manuscript.';
    if (trimmed.toLowerCase().includes('llzo')) {
      reply =
        'Across recent studies (2023–2026), Ta/Al co-doping lowers required sintering windows by ~40 °C. Key open gap: long-term interfacial impedance evolution below 0 °C under 5 MPa stack pressure.';
    } else if (trimmed.toLowerCase().includes('anova')) {
      reply =
        'Two-way ANOVA indicates significant dopant × temperature interaction (F = 18.4, p = 0.0004, η² = 0.74). Residual normality passed Shapiro–Wilk (p = 0.41) with homogeneous group variance.';
    } else if (trimmed.toLowerCase().includes('crispr')) {
      reply =
        'Suggested controls: guide-RNA GC percentage (45–70%), Cas9 RNP concentration, cell donor genetic background, and matched ATAC-seq accessibility windows.';
    }

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1221]">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Research Assistant Preview
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Scripted frontend demonstration
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant drawer"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={cn(
                'rounded-xl px-3.5 py-2.5 text-xs leading-relaxed',
                m.role === 'assistant'
                  ? 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200'
                  : 'ml-8 bg-blue-600 text-white'
              )}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 p-4 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendPrompt(s)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a sample research question..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              aria-label="Send prompt"
              className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
