import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Upload, Database, FileSpreadsheet, History } from 'lucide-react';
import { DatasetRecord } from '../types';
import {
  Card,
  Modal,
  PageHeader,
  ProgressBar,
  SectionTitle,
  cn,
} from '../components/ui/Primitives';

interface DatasetsPageProps {
  datasets: DatasetRecord[];
  isDark: boolean;
  onAddDataset: (ds: DatasetRecord) => void;
  onNotify: (title: string, description?: string) => void;
}

export function DatasetsPage({
  datasets,
  isDark,
  onAddDataset,
  onNotify,
}: DatasetsPageProps) {
  const [selectedId, setSelectedId] = useState(datasets[0].id);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newFormat, setNewFormat] = useState<'CSV' | 'XLSX' | 'JSON'>('CSV');

  const ds = datasets.find((d) => d.id === selectedId) ?? datasets[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const rawName = newName.trim() || `lab_cohort_${Math.floor(Math.random() * 90 + 10)}`;
    const ext = newFormat.toLowerCase();
    const filename = rawName.endsWith(`.${ext}`) ? rawName : `${rawName}.${ext}`;
    const created: DatasetRecord = {
      ...datasets[0],
      id: `ds-${Date.now()}`,
      name: filename,
      format: newFormat,
      size: '6.4 MB',
      rows: 3420,
      columns: 9,
      missingValues: 18,
      qualityScore: 97.2,
      updatedAt: 'Just now',
      description: 'Demonstration uploaded dataset validated against standard column typing rules.',
      history: [
        {
          version: 'v1.0',
          date: 'Dec 23, 2026',
          author: 'Dr. Elena Vance',
          note: `Initial ${newFormat} ingestion preview.`,
        },
      ],
    };
    onAddDataset(created);
    setSelectedId(created.id);
    setNewName('');
    setUploadOpen(false);
    onNotify('Dataset uploaded', `${filename} added to demonstration catalog.`);
  };

  const gridColor = isDark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.07)';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0D1221' : '#FFFFFF',
    borderColor: isDark ? '#1E2A44' : '#E2E8F0',
    borderRadius: '8px',
    fontSize: '12px',
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Dataset Management"
        subtitle="Inspect tabular schemas, data quality diagnostics, distribution charts, and version history across CSV, XLSX, and JSON sources."
        action={
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Upload Dataset
          </button>
        }
      />

      {/* Dataset Selector */}
      <div className="grid gap-3 md:grid-cols-3">
        {datasets.map((item) => {
          const active = item.id === ds.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                'rounded-xl border p-4 text-left transition-colors cursor-pointer',
                active
                  ? 'border-blue-500/60 bg-blue-600/8 dark:bg-blue-500/12'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-700'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <Database className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {item.format} · {item.size}
                </span>
              </div>
              <p className="mt-2.5 truncate font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {item.rows.toLocaleString()} rows · {item.columns} cols · {item.qualityScore}% quality
              </p>
            </button>
          );
        })}
      </div>

      {/* KPI Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Dataset Size', val: ds.size },
          { label: 'Total Rows', val: ds.rows.toLocaleString() },
          { label: 'Columns', val: String(ds.columns) },
          { label: 'Missing Values', val: String(ds.missingValues) },
          { label: 'Data Quality Score', val: `${ds.qualityScore}%`, bar: ds.qualityScore },
        ].map((metric) => (
          <Card key={metric.label} className="p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {metric.val}
            </p>
            {metric.bar !== undefined && (
              <ProgressBar value={metric.bar} tone="cyan" className="mt-2.5" />
            )}
          </Card>
        ))}
      </div>

      {/* Preview Table */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <SectionTitle
            title={`Preview: ${ds.name}`}
            subtitle={ds.description}
          />
          <span className="font-mono text-[11px] text-slate-500 tabular-nums">
            Showing {ds.previewRows.length} of {ds.rows.toLocaleString()} rows
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#0B0F1E] dark:text-slate-400">
              <tr>
                {ds.schema.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      'px-4 py-3 font-medium whitespace-nowrap',
                      col.type === 'numeric' && 'text-right'
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {ds.previewRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  {ds.schema.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-4 py-2.5 whitespace-nowrap',
                        col.type === 'numeric'
                          ? 'text-right font-mono tabular-nums text-slate-900 dark:text-slate-100'
                          : 'text-slate-700 dark:text-slate-300'
                      )}
                    >
                      {String(row[col.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Visualization Charts + Version History */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4 p-5">
          <SectionTitle
            title="Value Distribution"
            subtitle="Observed vs. baseline frequency"
          />
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ds.distribution} margin={{ top: 8, right: 6, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="bin" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" name="Observed" fill="#3B82F6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="baseline" name="Baseline" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4 p-5">
          <SectionTitle
            title="Quality & Yield Trend"
            subtitle="Across sequential batches"
          />
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ds.trend} margin={{ top: 8, right: 10, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="batch" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="purity" name="Quality (%)" stroke="#22D3EE" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="yield" name="Yield (%)" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4 p-5">
          <div className="flex items-center gap-2 mb-3">
            <History className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Dataset History
            </h2>
          </div>
          <ol className="space-y-3.5">
            {ds.history.map((h) => (
              <li
                key={h.version}
                className="border-b border-slate-100 pb-3 last:border-none last:pb-0 dark:border-slate-800/80"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-blue-600 dark:text-cyan-400">
                    {h.version}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">{h.date}</span>
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {h.note}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">{h.author}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Upload Modal */}
      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Dataset (Visual Demo)"
        subtitle="Supported schema formats: CSV, XLSX, JSON."
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 py-8 text-center dark:border-slate-700 dark:bg-[#0B0F1E]">
            <FileSpreadsheet className="h-8 w-8 text-blue-600 dark:text-cyan-400" />
            <p className="mt-2 text-xs font-medium text-slate-800 dark:text-slate-200">
              Drop CSV, XLSX, or JSON file here
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Visual interface only — no files leave your browser.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Dataset Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., thermal_cycling_q1"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Format
              </label>
              <select
                value={newFormat}
                onChange={(e) => setNewFormat(e.target.value as 'CSV' | 'XLSX' | 'JSON')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="CSV">CSV</option>
                <option value="XLSX">XLSX</option>
                <option value="JSON">JSON</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 cursor-pointer"
            >
              Add Dataset
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
