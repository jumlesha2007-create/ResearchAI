import React, { useMemo, useState } from 'react';
import { Bookmark, FolderOpen, FileText, Trash2 } from 'lucide-react';
import { ResearchPaper } from '../types';
import {
  Card,
  EmptyState,
  PageHeader,
  SectionTitle,
  cn,
} from '../components/ui/Primitives';

interface PapersPageProps {
  papers: ResearchPaper[];
  onToggleSave: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;
  onNotify: (title: string, description?: string) => void;
}

export function PapersPage({
  papers,
  onToggleSave,
  onUpdateNote,
  onNotify,
}: PapersPageProps) {
  const [tab, setTab] = useState<'saved' | 'queue' | 'annotated'>('saved');
  const [collection, setCollection] = useState<string>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const collections = useMemo(
    () => ['All', ...Array.from(new Set(papers.map((p) => p.collection)))],
    [papers]
  );

  const visible = useMemo(() => {
    return papers.filter((p) => {
      if (collection !== 'All' && p.collection !== collection) return false;
      if (tab === 'saved') return p.saved;
      if (tab === 'queue') return p.readStatus === 'In Queue' || p.readStatus === 'Unread';
      return p.readStatus === 'Annotated' || Boolean(p.notes);
    });
  }, [papers, tab, collection]);

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Research Papers Library"
        subtitle="Organize saved manuscripts, reading queues, thematic collections, and structured investigator annotations."
      />

      {/* Tabs + Collection Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111827] self-start">
          {[
            { id: 'saved' as const, label: 'Saved Papers' },
            { id: 'queue' as const, label: 'Reading Queue' },
            { id: 'annotated' as const, label: 'Annotated' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                tab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <FolderOpen className="h-4 w-4 shrink-0 text-slate-400" />
          <select
            aria-label="Filter by collection"
            value={collection}
            onChange={(e) => setCollection(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100"
          >
            {collections.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Collections' : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Papers Table / List */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <SectionTitle
            title={`${visible.length} Manuscripts`}
            subtitle={collection === 'All' ? 'Showing across all collections' : `Collection: ${collection}`}
          />
        </div>

        {visible.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Bookmark className="h-5 w-5" />}
              title="No papers in this view"
              description="Save papers from Literature Review or change the selected collection filter."
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {visible.map((paper) => {
              const isEditing = editingId === paper.id;
              return (
                <div key={paper.id} className="p-5 space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex items-start gap-3">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {paper.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {paper.authors} · {paper.journal} ·{' '}
                          <span className="tabular-nums">{paper.year}</span> · {paper.collection}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (isEditing) {
                            setEditingId(null);
                          } else {
                            setEditingId(paper.id);
                            setDraftNote(paper.notes ?? '');
                          }
                        }}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {isEditing ? 'Close Note' : paper.notes ? 'Edit Note' : 'Add Note'}
                      </button>
                      {paper.saved && (
                        <button
                          type="button"
                          aria-label={`Remove ${paper.title} from saved`}
                          onClick={() => onToggleSave(paper.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {paper.notes && !isEditing && (
                    <div className="ml-7 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#0B0F1E] dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Researcher Note:{' '}
                      </span>
                      {paper.notes}
                    </div>
                  )}

                  {isEditing && (
                    <div className="ml-7 space-y-2">
                      <textarea
                        rows={2}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Record key takeaway, limitation, or page citation..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateNote(paper.id, draftNote);
                            setEditingId(null);
                            onNotify('Annotation saved', paper.title);
                          }}
                          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 cursor-pointer"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
