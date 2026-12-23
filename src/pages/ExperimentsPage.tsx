import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Play, FlaskConical } from 'lucide-react';
import { ExperimentRun } from '../types';
import { GROUP_COMPARISON } from '../data/mockData';
import {
  Card,
  PageHeader,
  SectionTitle,
  StatusText,
} from '../components/ui/Primitives';

interface ExperimentsPageProps {
  experiments: ExperimentRun[];
  isDark: boolean;
  onAddExperiment: (exp: ExperimentRun) => void;
  onNotify: (title: string, description?: string) => void;
}

export function ExperimentsPage({
  experiments,
  isDark,
  onAddExperiment,
  onNotify,
}: ExperimentsPageProps) {
  const [name, setName] = useState('Low-Temp Impedance Sweep (0 °C to 25 °C)');
  const [indVar, setIndVar] = useState('Ambient Temperature (°C)');
  const [depVar, setDepVar] = useState('Ionic Conductivity (mS/cm)');
  const [ctrlVars, setCtrlVars] = useState('5 MPa pressure, Ta-0.50 SPS');
  const [sampleSize, setSampleSize] = useState(48);
  const [method, setMethod] = useState('Two-Way ANOVA');

  const handleQueue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const run: ExperimentRun = {
      id: `exp-${Math.floor(Math.random() * 800 + 200)}`,
      name: name.trim(),
      project: 'Solid-State Electrolyte Ion Conductivity',
      method,
      independentVar: indVar,
      dependentVar: depVar,
      controlVars: ctrlVars,
      sampleSize,
      pValue: 0.0018,
      effectSize: 0.62,
      rSquared: 0.84,
      status: 'Scheduled',
      date: 'Dec 23, 2026',
    };
    onAddExperiment(run);
    onNotify('Experiment queued', `${run.name} added to run ledger.`);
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
        title="AI Experiments"
        subtitle="Configure experimental variables, sample sizes, and statistical tests, then compare outcomes across completed trials."
      />

      {/* Config Form + Comparison Chart */}
      <div className="grid gap-6 xl:grid-cols-12 items-stretch">
        <Card className="xl:col-span-6 p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Experiment Configuration
            </h2>
          </div>

          <form onSubmit={handleQueue} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Experiment Title
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Independent Variable
                </label>
                <input
                  type="text"
                  value={indVar}
                  onChange={(e) => setIndVar(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Dependent Variable
                </label>
                <input
                  type="text"
                  value={depVar}
                  onChange={(e) => setDepVar(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Control Variables
              </label>
              <input
                type="text"
                value={ctrlVars}
                onChange={(e) => setCtrlVars(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Sample Size (n)
                </label>
                <input
                  type="number"
                  min={10}
                  max={10000}
                  value={sampleSize}
                  onChange={(e) => setSampleSize(Number(e.target.value) || 10)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Statistical Method
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
                >
                  <option>Two-Way ANOVA</option>
                  <option>Mixed-Effects Regression</option>
                  <option>Logistic Regression</option>
                  <option>Welch’s t-test</option>
                  <option>Kruskal–Wallis Test</option>
                  <option>Weibull Survival Regression</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Queue Experiment Run
              </button>
            </div>
          </form>
        </Card>

        <Card className="xl:col-span-6 p-5 sm:p-6 flex flex-col">
          <SectionTitle
            title="Experimental Results Comparison"
            subtitle="Mean ionic conductivity (mS/cm) across dopant treatment groups"
          />
          <div className="mt-4 h-[270px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GROUP_COMPARISON} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="group" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="conductivity" name="σ (mS/cm)" fill="#3B82F6" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Ta-0.50 SPS demonstrates an +82.4% improvement over Control LLZO (n = 48 total pellets, p = 0.0004).
          </p>
        </Card>
      </div>

      {/* Runs Ledger Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <SectionTitle
            title="Experiment Ledger"
            subtitle="Configuration parameters and statistical summary metrics"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#0B0F1E] dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Experiment</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Method</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Variables</th>
                <th className="px-4 py-3 font-medium text-right whitespace-nowrap">n</th>
                <th className="px-4 py-3 font-medium text-right whitespace-nowrap">p-value</th>
                <th className="px-4 py-3 font-medium text-right whitespace-nowrap">R²</th>
                <th className="px-4 py-3 font-medium whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {experiments.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900 dark:text-slate-100">{exp.name}</p>
                    <p className="text-[11px] text-slate-500">{exp.date}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {exp.method}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400 max-w-[240px] truncate">
                    {exp.independentVar} → {exp.dependentVar}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {exp.sampleSize.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
                    {exp.pValue.toFixed(4)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {exp.rSquared.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusText status={exp.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
