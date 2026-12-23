import React, { useState } from 'react';
import { FileDown, Eye, Pencil, Check } from 'lucide-react';
import { ReportSection } from '../types';
import { Card, PageHeader, cn } from '../components/ui/Primitives';

interface ReportsPageProps {
  sections: ReportSection[];
  onUpdateSection: (id: string, content: string) => void;
  onNotify: (title: string, description?: string) => void;
}

export function ReportsPage({
  sections,
  onUpdateSection,
  onNotify,
}: ReportsPageProps) {
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  const activeSection =
    sections.find((s) => s.id === activeId) ?? sections[0];

  const wordCount = sections
    .map((s) => s.content.trim().split(/\s+/).filter(Boolean).length)
    .reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Research Reports"
        subtitle="Draft, edit, preview, and export structured scientific manuscripts with full methodological traceability."
        action={
          <>
            <button
              type="button"
              onClick={() =>
                onNotify(
                  'DOCX export prepared',
                  'Formatted manuscript demo package ready (no server file generated).'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" />
              Export DOCX
            </button>
            <button
              type="button"
              onClick={() =>
                onNotify(
                  'PDF export prepared',
                  'Two-column journal PDF preview queued (visual demonstration).'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" />
              Export PDF
            </button>
          </>
        }
      />

      {/* Mode Switch Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111827]">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              mode === 'edit'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            )}
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Report
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              mode === 'preview'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            Report Preview
          </button>
        </div>

        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {sections.length} sections · {wordCount.toLocaleString()} words
        </span>
      </div>

      {/* Main Layout */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Section Outline */}
        <Card className="lg:col-span-3 p-3 lg:sticky lg:top-24">
          <p className="px-2.5 pb-2 pt-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
            Manuscript Outline
          </p>
          <nav className="space-y-0.5">
            {sections.map((sec, idx) => {
              const active = sec.id === activeId && mode === 'edit';
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setActiveId(sec.id);
                    if (mode === 'preview') {
                      document
                        .getElementById(`report-sec-${sec.id}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-blue-600/12 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                  )}
                >
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="truncate">{sec.title}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        {/* Editor or Formatted Preview */}
        <div className="lg:col-span-9">
          {mode === 'edit' ? (
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800/80">
                <div>
                  <p className="font-mono text-[11px] text-slate-400">
                    Section Editor
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {activeSection.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNotify('Section saved locally', `${activeSection.title} updated in draft.`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Save Section
                </button>
              </div>

              <textarea
                rows={12}
                value={activeSection.content}
                onChange={(e) => onUpdateSection(activeSection.id, e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-200"
              />
            </Card>
          ) : (
            <Card className="p-6 sm:p-10 space-y-7 max-w-4xl">
              {sections.map((sec) => (
                <section key={sec.id} id={`report-sec-${sec.id}`} className="scroll-mt-24">
                  {sec.id === 'title' ? (
                    <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        Dr. Elena Vance · Henrik Lindqvist · Materials & AI Lab · Dec 2026
                      </p>
                      <h2 className="font-display text-2xl font-bold leading-snug text-slate-900 dark:text-slate-50 [text-wrap:balance]">
                        {sec.content}
                      </h2>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">
                        {sec.title}
                      </h3>
                      <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300">
                        {sec.content}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
