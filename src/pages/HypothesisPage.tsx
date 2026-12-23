import React, { useState } from 'react';
import { Lightbulb, Bookmark, BookmarkCheck, RefreshCw } from 'lucide-react';
import { HypothesisCard } from '../types';
import {
  Card,
  PageHeader,
  SectionTitle,
  SkeletonRows,
  cn,
} from '../components/ui/Primitives';

interface HypothesisPageProps {
  hypotheses: HypothesisCard[];
  onAddHypothesis: (hyp: HypothesisCard) => void;
  onToggleSave: (id: string) => void;
  onNotify: (title: string, description?: string) => void;
}

export function HypothesisPage({
  hypotheses,
  onAddHypothesis,
  onToggleSave,
  onNotify,
}: HypothesisPageProps) {
  const [problem, setProblem] = useState(
    'Sub-seasonal monsoon rainfall forecasts lose anomaly correlation sharply past lead day 16 during ENSO transition years.'
  );
  const [question, setQuestion] = useState(
    'Does adding multi-scale spherical message passing reduce week-3 precipitation forecast error compared with numerical ensembles?'
  );
  const [domain, setDomain] = useState('Climate Physics');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim() || !question.trim()) return;
    setGenerating(true);

    window.setTimeout(() => {
      const created: HypothesisCard = {
        id: `hyp-${Date.now()}`,
        title: `${domain}: Structured Intervention Hypothesis`,
        domain,
        problem: problem.trim(),
        question: question.trim(),
        nullHypothesis:
          'H₀: Primary outcome metrics do not differ significantly between the proposed intervention condition and the established control baseline (α = 0.05).',
        alternativeHypothesis:
          'H₁: The proposed intervention produces a statistically significant and reproducible improvement on the primary quantitative endpoint relative to control.',
        independentVar:
          domain === 'Climate Physics'
            ? 'Forecast architecture (Spherical GNN vs. Operational NWP)'
            : 'Controlled experimental treatment level',
        dependentVar:
          domain === 'Climate Physics'
            ? 'Anomaly Correlation Coefficient (ACC) at lead days 16–26'
            : 'Primary quantitative performance measure',
        controlVars: [
          'Evaluation window & baseline calibration',
          'Environmental / sample stratification strata',
          'Replicate seed variance',
        ],
        expectedOutcome:
          'Consistent effect-size gain observed across stratified hold-out validation sets with normal residual distribution.',
        confidenceLabel: 'Demo suggestion generated',
        saved: false,
        createdAt: 'Just now',
      };
      onAddHypothesis(created);
      setGenerating(false);
      onNotify(
        'Sample hypothesis drafted',
        'Generated using frontend demonstration templates.'
      );
    }, 650);
  };

  return (
    <div className="space-y-6 animate-page-in">
      <PageHeader
        title="Hypothesis Generator"
        subtitle="Frame a research problem and question to preview structured null/alternative hypotheses, variable mappings, and expected outcomes."
      />

      {/* Input Workspace */}
      <Card className="p-6">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Research Domain
              </label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              >
                <option>Climate Physics</option>
                <option>Materials Science</option>
                <option>Computational Biology</option>
                <option>Chemical Engineering</option>
                <option>Neuroscience</option>
              </select>
            </div>
            <div className="md:col-span-8">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Research Problem Statement
              </label>
              <input
                type="text"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Core Research Question
            </label>
            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#0B0F1E] dark:text-slate-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              UI demonstration mode — outputs structured scientific templates without live API calls.
            </span>
            <button
              type="submit"
              disabled={generating}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
            >
              {generating ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Lightbulb className="h-3.5 w-3.5" />
              )}
              {generating ? 'Drafting...' : 'Generate Hypothesis'}
            </button>
          </div>
        </form>
      </Card>

      {generating && <SkeletonRows rows={2} />}

      {/* Suggested Hypotheses */}
      <div className="space-y-4">
        <SectionTitle
          title="Suggested Hypotheses"
          subtitle={`${hypotheses.length} structured hypotheses in your workspace`}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {hypotheses.map((hyp) => (
            <Card key={hyp.id} className="p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {hyp.domain} · {hyp.confidenceLabel} · {hyp.createdAt}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50">
                    {hyp.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSave(hyp.id)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    hyp.saved
                      ? 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-cyan-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                  )}
                >
                  {hyp.saved ? (
                    <BookmarkCheck className="h-3.5 w-3.5" />
                  ) : (
                    <Bookmark className="h-3.5 w-3.5" />
                  )}
                  {hyp.saved ? 'Saved' : 'Save Hypothesis'}
                </button>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0B0F1E]">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Null Hypothesis
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {hyp.nullHypothesis}
                  </p>
                </div>

                <div className="rounded-lg border border-blue-500/25 bg-blue-50/50 p-3 dark:bg-blue-500/10">
                  <p className="font-semibold text-blue-900 dark:text-blue-200">
                    Alternative Hypothesis
                  </p>
                  <p className="mt-1 text-blue-900/80 dark:text-blue-100/90">
                    {hyp.alternativeHypothesis}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800/80">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Independent Variable
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                    {hyp.independentVar}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Dependent Variable
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                    {hyp.dependentVar}
                  </p>
                </div>
              </div>

              <div className="text-xs space-y-1">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Control Variables
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {hyp.controlVars.join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Expected Outcome
                </p>
                <p className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {hyp.expectedOutcome}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
