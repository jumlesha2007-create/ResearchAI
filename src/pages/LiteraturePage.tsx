import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Search, Bookmark, BookmarkCheck, BookOpen, Copy } from 'lucide-react';
import { ResearchPaper } from '../types';
import {
  Card,
  EmptyState,
  Modal,
  PageHeader,
  SectionTitle,
  cn,
} from '../components/ui/Primitives';

interface LiteraturePageProps {
  papers: ResearchPaper[];
  isDark: boolean;
  onToggleSave: (id: string) => void;
  onNotify: (title: string, description?: string) => void;
}

export function LiteraturePage({
  papers,
  isDark,
  onToggleSave,
  onNotify,
}: LiteraturePageProps) {
  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'citations' | 'year'>('relevance');
  const [activePaper, setActivePaper] = useState<ResearchPaper | null>(null);

  const domains = useMemo(
    () => ['All', ...Array.from(new Set(papers.map((p) => p.domain)))],
    [papers]
  );
  const years = useMemo(
    () => ['All', ...Array.from(new Set(papers.map((p) => String(p.year)))).sort().reverse()],
    [papers]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return papers
      .filter((p) => {
        if (yearFilter !== 'All' && String(p.year) !== yearFilter) return false;
        if (domainFilter !== 'All' && p.domain !== domainFilter) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.doi.toLowerCase().includes(q) ||
          p.abstract.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'citations') return b.citations - a.citations;
        if (sortBy === 'year') return b.year - a.year;
        return b.relevance - a.relevance;
      });
  }, [papers, query, yearFilter, domainFilter, sortBy]);

  const trendData = useMemo(() => {
    const byYear: Record<string, number> = { '2022': 18, '2023': 29, '2024': 44, '2025': 62, '2026': 78 };
    return Object.entries(byYear).map(([year, count]) => ({ year, count }));
  }, []);

  const totalCitations = filtered.reduce((acc, p) => acc + p.citations, 0);

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Literature Review"
        subtitle="Discover, filter, and synthesize peer-reviewed scientific publications by title, author, DOI, year, or domain."
      />

      {/* Filter & Search Bar */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, DOI, or keyword..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by publication year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years' : y}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by research domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            >
              {domains.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Domains' : d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Sort papers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="citations">Sort: Citations</option>
              <option value="year">Sort: Newest</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-12 items-start">
        {/* Paper Cards */}
        <div className="xl:col-span-8 space-y-4">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-5 w-5" />}
              title="No matching papers found"
              description="Try clearing your search query or widening the publication year and domain filters."
              actionLabel="Reset Filters"
              onAction={() => {
                setQuery('');
                setYearFilter('All');
                setDomainFilter('All');
              }}
            />
          ) : (
            filtered.map((paper) => (
              <Card key={paper.id} className="p-5 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{paper.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{paper.journal}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{paper.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px] tabular-nums">
                    {paper.citations} citations
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold leading-snug text-slate-900 dark:text-slate-50">
                  {paper.title}
                </h3>

                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {paper.authors}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {paper.abstract}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800/80">
                  <span className="font-mono text-[11px] text-slate-400">
                    DOI: {paper.doi}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(paper.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                        paper.saved
                          ? 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-cyan-300'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      )}
                    >
                      {paper.saved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                      {paper.saved ? 'Saved' : 'Save Paper'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePaper(paper)}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
                    >
                      Read Paper
                    </button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Research Insights Panel */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-24">
          <Card className="p-5 space-y-4">
            <SectionTitle
              title="Research Insights"
              subtitle="Summary across current search selection"
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0B0F1E]">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Matched Papers</p>
                <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                  {filtered.length}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0B0F1E]">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Total Citations</p>
                <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                  {totalCitations.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ top: 8, right: 6, left: -24, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.07)'}
                  />
                  <XAxis dataKey="year" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0D1221' : '#FFFFFF',
                      borderColor: isDark ? '#1E2A44' : '#E2E8F0',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Publications" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="border-t border-slate-100 pt-3.5 dark:border-slate-800/80 space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                Emerging Synthesis Themes
              </p>
              <p>• Rapid spark-plasma sintering cuts Li volatilization losses by up to 64%.</p>
              <p>• Chromatin accessibility consistently improves off-target specificity estimates.</p>
              <p>• Provenance auditing correlates with higher replication success across cohorts.</p>
            </div>
          </Card>
        </aside>
      </div>

      {/* Read Paper Modal */}
      <Modal
        open={Boolean(activePaper)}
        onClose={() => setActivePaper(null)}
        title={activePaper?.title ?? ''}
        subtitle={
          activePaper
            ? `${activePaper.authors} · ${activePaper.journal} (${activePaper.year})`
            : undefined
        }
        maxWidth="max-w-2xl"
      >
        {activePaper && (
          <div className="space-y-5 text-sm">
            <div>
              <h4 className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                Abstract
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {activePaper.abstract}
              </p>
            </div>

            <div>
              <h4 className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
                Key Extracted Findings
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {activePaper.keyFindings.map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-blue-600 dark:text-cyan-400">
                      0{idx + 1}.
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-[#0B0F1E]">
              <span className="font-mono text-slate-600 dark:text-slate-400">
                DOI: {activePaper.doi}
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `${activePaper.authors} (${activePaper.year}). ${activePaper.title}. ${activePaper.journal}. https://doi.org/${activePaper.doi}`
                  );
                  onNotify('Citation copied', 'APA citation copied to clipboard.');
                }}
                className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:text-blue-500 dark:text-cyan-400 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Citation
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
