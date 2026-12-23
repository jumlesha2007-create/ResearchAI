import React, { useState } from 'react';
import {
  Plus,
  Upload,
  FileText,
  FileSpreadsheet,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Target,
} from 'lucide-react';
import { ResearchProject, UploadedFileItem } from '../types';
import {
  Card,
  Modal,
  PageHeader,
  ProgressBar,
  SectionTitle,
  StatusText,
  cn,
} from '../components/ui/Primitives';

interface WorkspacePageProps {
  projects: ResearchProject[];
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  onCreateProject: (project: ResearchProject) => void;
  onUploadFile: (projectId: string, file: UploadedFileItem) => void;
  onAdvanceStage: (projectId: string, stageId: number) => void;
  onNotify: (title: string, description?: string) => void;
}

export function WorkspacePage({
  projects,
  selectedProjectId,
  onSelectProject,
  onCreateProject,
  onUploadFile,
  onAdvanceStage,
  onNotify,
}: WorkspacePageProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDomain, setNewDomain] = useState('Materials Science');
  const [newDesc, setNewDesc] = useState('');
  const [newObjective, setNewObjective] = useState('');

  const project =
    projects.find((p) => p.id === selectedProjectId) ?? projects[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `proj-${Date.now()}`;
    const created: ResearchProject = {
      id,
      title: newTitle.trim(),
      domain: newDomain,
      description:
        newDesc.trim() ||
        'Structured investigation initialized for literature synthesis, dataset standardization, and empirical validation.',
      objectives: [
        newObjective.trim() || 'Establish baseline literature matrix and quantitative endpoint.',
        'Prepare reproducible dataset schema with audit trail.',
      ],
      progress: 12,
      status: 'Draft',
      lastUpdated: 'Just now',
      lead: 'Dr. Elena Vance',
      paperCount: 0,
      datasetCount: 0,
      experimentCount: 0,
      stages: [
        { id: 1, name: 'Literature Review', status: 'In Progress', progress: 35, ownerAgent: 'Literature Review Agent', summary: 'Initial scoping query drafted for peer-reviewed archives.', deliverable: 'Scoping Matrix', updatedAt: 'Today' },
        { id: 2, name: 'Dataset Preparation', status: 'Pending', progress: 0, ownerAgent: 'Dataset Preparation Agent', summary: 'Awaiting source CSV, XLSX, or JSON dataset upload.', deliverable: 'Cleaned Dataset', updatedAt: '—' },
        { id: 3, name: 'Hypothesis Formulation', status: 'Pending', progress: 0, ownerAgent: 'Hypothesis Generation Agent', summary: 'Queued behind literature gap extraction.', deliverable: 'Hypothesis Ledger', updatedAt: '—' },
        { id: 4, name: 'Experimental Design', status: 'Pending', progress: 0, ownerAgent: 'Experiment Design Agent', summary: 'Define independent, dependent, and control variables.', deliverable: 'Study Protocol', updatedAt: '—' },
        { id: 5, name: 'Statistical Analysis', status: 'Pending', progress: 0, ownerAgent: 'Statistical Analysis Agent', summary: 'Select parametric or non-parametric evaluation tests.', deliverable: 'Analysis Output', updatedAt: '—' },
        { id: 6, name: 'Result Validation', status: 'Pending', progress: 0, ownerAgent: 'Validation Agent', summary: 'Cross-check normality and replication intervals.', deliverable: 'Validation Audit', updatedAt: '—' },
        { id: 7, name: 'Research Report Generation', status: 'Pending', progress: 0, ownerAgent: 'Research Writing Agent', summary: 'Compile publication-ready manuscript draft.', deliverable: 'Draft Manuscript', updatedAt: '—' },
      ],
      files: [],
    };
    onCreateProject(created);
    onSelectProject(id);
    setNewTitle('');
    setNewDesc('');
    setNewObjective('');
    setCreateOpen(false);
    onNotify('Research project created', created.title);
  };

  const simulateUpload = (category: UploadedFileItem['category']) => {
    const sampleNames = {
      Document: `research_notes_${Math.floor(Math.random() * 90 + 10)}.docx`,
      'PDF Paper': `review_reference_${Math.floor(Math.random() * 90 + 10)}.pdf`,
      Dataset: `experimental_batch_${Math.floor(Math.random() * 90 + 10)}.csv`,
    };
    const item: UploadedFileItem = {
      id: `f-${Date.now()}`,
      name: sampleNames[category],
      category,
      size: category === 'Dataset' ? '12.4 MB' : '2.8 MB',
      uploadedAt: 'Just now',
    };
    onUploadFile(project.id, item);
    onNotify(`${category} added`, `${item.name} queued in demo workspace.`);
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Research Workspace"
        subtitle="Manage study objectives, upload research assets, and track progress across all seven workflow stages."
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Create New Research
          </button>
        }
      />

      {/* Project Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {projects.map((p) => {
          const active = p.id === project.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProject(p.id)}
              className={cn(
                'rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                active
                  ? 'border-blue-500/60 bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400 dark:hover:text-slate-100'
              )}
            >
              {p.title}
            </button>
          );
        })}
      </div>

      {/* Active Project Brief + Progress */}
      <Card className="p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <StatusText status={project.status} />
              <span aria-hidden="true">·</span>
              <span>{project.domain}</span>
              <span aria-hidden="true">·</span>
              <span>Lead: {project.lead}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Updated {project.lastUpdated}</span>
            </div>

            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {project.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              {project.description}
            </p>

            <div className="pt-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <Target className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                Research Objectives
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-72 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0B0F1E] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Overall Progress
              </span>
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {project.progress}%
              </span>
            </div>
            <ProgressBar value={project.progress} tone="blue" />
            <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-3 text-center dark:border-slate-800">
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {project.paperCount}
                </p>
                <p className="text-[11px] text-slate-500">Papers</p>
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {project.datasetCount}
                </p>
                <p className="text-[11px] text-slate-500">Datasets</p>
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {project.experimentCount}
                </p>
                <p className="text-[11px] text-slate-500">Runs</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 7 Research Workflow Stages */}
      <div className="space-y-4">
        <SectionTitle
          title="Seven-Stage Research Pipeline"
          subtitle="Click any stage action to preview completion progression across the workflow"
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {project.stages.map((stage) => {
            const Icon =
              stage.status === 'Completed'
                ? CheckCircle2
                : stage.status === 'In Progress'
                ? Clock
                : Circle;
            const iconColor =
              stage.status === 'Completed'
                ? 'text-cyan-600 dark:text-cyan-400'
                : stage.status === 'In Progress'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-400';

            return (
              <Card key={stage.id} className="p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        Stage 0{stage.id}
                      </span>
                    </div>
                    <StatusText status={stage.status} />
                  </div>

                  <h3 className="mt-3 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {stage.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{stage.deliverable}</span>
                      <span className="font-mono tabular-nums">{stage.progress}%</span>
                    </div>
                    <ProgressBar
                      value={stage.progress}
                      tone={
                        stage.status === 'Completed'
                          ? 'emerald'
                          : stage.status === 'In Progress'
                          ? 'blue'
                          : 'violet'
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] dark:border-slate-800/80">
                    <span className="text-slate-500 dark:text-slate-400 truncate pr-2">
                      {stage.ownerAgent}
                    </span>
                    <button
                      type="button"
                      disabled={stage.status === 'Completed'}
                      onClick={() => onAdvanceStage(project.id, stage.id)}
                      className={cn(
                        'font-medium whitespace-nowrap transition-colors',
                        stage.status === 'Completed'
                          ? 'text-slate-400 cursor-default'
                          : 'text-blue-600 hover:text-blue-500 dark:text-cyan-400 cursor-pointer'
                      )}
                    >
                      {stage.status === 'Completed' ? 'Done' : 'Advance →'}
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Upload Zones & Project Files */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Upload Documents', hint: 'DOCX, TXT, MD', category: 'Document' as const, icon: FileText },
            { label: 'Upload PDF Papers', hint: 'Peer-reviewed PDFs', category: 'PDF Paper' as const, icon: BookOpen },
            { label: 'Upload Datasets', hint: 'CSV, XLSX, JSON', category: 'Dataset' as const, icon: FileSpreadsheet },
          ].map(({ label, hint, category, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => simulateUpload(category)}
              className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center transition-colors hover:border-blue-500 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-cyan-500/60 dark:hover:bg-blue-500/5 cursor-pointer"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-cyan-400 transition-transform group-hover:-translate-y-0.5">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {label}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {hint}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 dark:text-cyan-400">
                <Upload className="h-3 w-3" />
                Add demo file
              </span>
            </button>
          ))}
        </div>

        <Card className="lg:col-span-5 p-5">
          <SectionTitle
            title="Attached Workspace Assets"
            subtitle={`${project.files.length} files indexed`}
          />
          <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800/80">
            {project.files.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No files attached yet. Use any upload dropzone to add demonstration assets.
              </p>
            ) : (
              project.files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-slate-800 dark:text-slate-200">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {file.category} · {file.uploadedAt}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-slate-500 tabular-nums">
                    {file.size}
                  </span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Create New Research Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create New Research Project"
        subtitle="Initialize a seven-stage workflow inside your demonstration workspace."
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Research Title
            </label>
            <input
              required
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Antimicrobial Peptide Stability Modeling"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Research Domain
            </label>
            <select
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option>Materials Science</option>
              <option>Computational Biology</option>
              <option>Climate Physics</option>
              <option>Chemical Engineering</option>
              <option>AI & Methodology</option>
              <option>Neuroscience</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Briefly outline the scope and core scientific question..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Primary Objective
            </label>
            <input
              type="text"
              value={newObjective}
              onChange={(e) => setNewObjective(e.target.value)}
              placeholder="e.g., Evaluate thermal half-life across 12 buffer formulations."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Create Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
