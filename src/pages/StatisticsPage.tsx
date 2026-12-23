import React, { useState } from 'react';
import {
  ComposedChart,
  Scatter,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  CORRELATION_LABELS,
  CORRELATION_MATRIX,
  DESCRIPTIVE_STATS,
  DISTRIBUTION_DATA,
  GROUP_COMPARISON,
  REGRESSION_SCATTER,
} from '../data/mockData';
import {
  Card,
  PageHeader,
  SectionTitle,
  cn,
} from '../components/ui/Primitives';

interface StatisticsPageProps {
  isDark: boolean;
}

export function StatisticsPage({ isDark }: StatisticsPageProps) {
  const [cohort, setCohort] = useState<'all' | 'ta' | 'nb'>('all');

  const gridColor = isDark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.07)';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0D1221' : '#FFFFFF',
    borderColor: isDark ? '#1E2A44' : '#E2E8F0',
    borderRadius: '8px',
    fontSize: '12px',
  };

  const getCellStyle = (val: number) => {
    if (val >= 0.8) return 'bg-blue-600/85 text-white';
    if (val >= 0.4) return 'bg-blue-500/45 text-slate-900 dark:text-slate-50';
    if (val >= 0.0) return 'bg-slate-200/60 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300';
    if (val >= -0.45) return 'bg-violet-500/30 text-slate-900 dark:text-slate-100';
    return 'bg-violet-600/75 text-white';
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Statistical Analysis"
        subtitle="Descriptive summaries, pairwise correlation matrix, linear regression fit, sample distributions, and group comparisons."
        action={
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111827]">
            {[
              { id: 'all' as const, label: 'All Cohorts' },
              { id: 'ta' as const, label: 'Ta-Doped' },
              { id: 'nb' as const, label: 'Nb-Doped' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCohort(item.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                  cohort === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Key Analytical Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Coefficient of Determination', value: cohort === 'ta' ? '0.924' : cohort === 'nb' ? '0.841' : '0.892', unit: 'R²' },
          { label: 'Omnibus ANOVA p-value', value: cohort === 'ta' ? '0.0002' : cohort === 'nb' ? '0.0031' : '0.0004', unit: 'α = 0.05' },
          { label: 'Shapiro–Wilk Normality', value: '0.412', unit: 'p > 0.05' },
          { label: 'Effect Size (Eta Squared)', value: cohort === 'ta' ? '0.78' : '0.74', unit: 'η²' },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {kpi.value}
              </span>
              <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                {kpi.unit}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Descriptive Statistics Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <SectionTitle
            title="Descriptive Statistics"
            subtitle="Uniform decimal precision across key experimental covariates (n = 12,480 records)"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#0B0F1E] dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">Variable</th>
                <th className="px-4 py-3 font-medium text-right">Mean</th>
                <th className="px-4 py-3 font-medium text-right">Median</th>
                <th className="px-4 py-3 font-medium text-right">SD</th>
                <th className="px-4 py-3 font-medium text-right">Min</th>
                <th className="px-4 py-3 font-medium text-right">Max</th>
                <th className="px-4 py-3 font-medium text-right">IQR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {DESCRIPTIVE_STATS.map((row) => (
                <tr key={row.variable} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {row.variable}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">{row.mean.toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">{row.median.toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">{row.sd.toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">{row.min.toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">{row.max.toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">{row.iqr.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Correlation Heatmap + Regression Scatter */}
      <div className="grid gap-6 xl:grid-cols-12">
        <Card className="xl:col-span-6 p-5 sm:p-6">
          <SectionTitle
            title="Correlation Analysis (Pearson r)"
            subtitle="Discrete ramp from −1.0 (violet) to +1.0 (electric blue)"
          />
          <div className="mt-4 overflow-x-auto">
            <div className="min-w-[420px]">
              <div className="grid grid-cols-7 gap-1 text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                <div />
                {CORRELATION_LABELS.map((l) => (
                  <div key={l} className="text-center truncate">
                    {l}
                  </div>
                ))}
              </div>
              {CORRELATION_MATRIX.map((row, rIdx) => (
                <div key={CORRELATION_LABELS[rIdx]} className="grid grid-cols-7 gap-1 mb-1">
                  <div className="flex items-center pr-2 font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {CORRELATION_LABELS[rIdx]}
                  </div>
                  {row.map((val, cIdx) => (
                    <div
                      key={cIdx}
                      title={`${CORRELATION_LABELS[rIdx]} × ${CORRELATION_LABELS[cIdx]}: r = ${val.toFixed(2)}`}
                      className={cn(
                        'flex h-10 items-center justify-center rounded-md font-mono text-[11px] font-medium tabular-nums transition-transform hover:scale-[1.03]',
                        getCellStyle(val)
                      )}
                    >
                      {val.toFixed(2)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>−1.00 (Inverse)</span>
            <span>0.00</span>
            <span>+1.00 (Direct)</span>
          </div>
        </Card>

        <Card className="xl:col-span-6 p-5 sm:p-6">
          <SectionTitle
            title="Regression Analysis"
            subtitle="Relative Density (%) predicting Ionic Conductivity σ (mS/cm)"
          />
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={REGRESSION_SCATTER} margin={{ top: 10, right: 14, left: -16, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="x"
                  type="number"
                  domain={[92.5, 99.5]}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <YAxis
                  domain={[0.6, 1.35]}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="fit"
                  name="OLS Fit"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  dot={false}
                />
                <Scatter dataKey="actual" name="Observed σ" fill="#3B82F6" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            y = 0.091x − 7.74 · R² = 0.892 · Std. Error = 0.032 mS/cm
          </p>
        </Card>
      </div>

      {/* Distribution Histogram + Group Comparison */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionTitle
            title="Conductivity Distribution"
            subtitle="Sample histogram overlaid with fitted normal density curve"
          />
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={DISTRIBUTION_DATA} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="bin" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="freq" name="Frequency" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="curve" name="Normal Fit" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <SectionTitle
            title="Cycle Retention Comparison"
            subtitle="Percentage capacity retained after 1,000 cycles"
          />
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GROUP_COMPARISON} margin={{ top: 8, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="group" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[75, 100]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="retention" name="Retention (%)" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
