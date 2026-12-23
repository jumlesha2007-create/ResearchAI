import React, { useMemo, useState } from 'react';
import { Search, Library, ArrowRight } from 'lucide-react';
import { KnowledgeArticle } from '../types';
import {
  Card,
  EmptyState,
  Modal,
  PageHeader,
  cn,
} from '../components/ui/Primitives';

interface KnowledgeBasePageProps {
  articles: KnowledgeArticle[];
}

export function KnowledgeBasePage({ articles }: KnowledgeBasePageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState<KnowledgeArticle | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [articles, query, category]);

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Knowledge Base"
        subtitle="Standard operating procedures, methodology templates, statistical selection guides, and lab documentation."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search protocols and guides..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                category === cat
                  ? 'border-blue-500/50 bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-cyan-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400 dark:hover:text-slate-100'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Library className="h-5 w-5" />}
          title="No guides match your search"
          description="Try broadening your search terms or selecting All categories."
          actionLabel="Clear Search"
          onAction={() => {
            setQuery('');
            setCategory('All');
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((article) => (
            <Card
              key={article.id}
              onClick={() => setActive(article)}
              className="group p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {article.category} · {article.readTime} · Updated {article.updatedAt}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {article.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-cyan-400">
                Read guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.title ?? ''}
        subtitle={
          active
            ? `${active.category} · ${active.readTime} · Updated ${active.updatedAt}`
            : undefined
        }
        maxWidth="max-w-2xl"
      >
        {active && (
          <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <p className="font-medium text-slate-900 dark:text-slate-100">
              {active.summary}
            </p>
            <div className="space-y-3 border-t border-slate-100 pt-4 text-xs leading-relaxed dark:border-slate-800">
              {active.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
