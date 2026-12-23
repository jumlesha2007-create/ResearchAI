import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { ToastMessage } from '../../types';

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function Card({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border border-slate-200/90 bg-white dark:border-slate-800/90 dark:bg-[#111827] transition-colors duration-200',
        onClick && 'cursor-pointer hover:border-blue-500/40 dark:hover:border-blue-500/40',
        className
      )}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-[28px] [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      {action && <div className="flex items-center gap-2.5 shrink-0">{action}</div>}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h2 className="font-display text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ProgressBar({
  value,
  tone = 'blue',
  className,
}: {
  value: number;
  tone?: 'blue' | 'violet' | 'cyan' | 'emerald';
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const barColors = {
    blue: 'from-blue-600 to-cyan-400',
    violet: 'from-violet-600 to-blue-400',
    cyan: 'from-cyan-500 to-blue-500',
    emerald: 'from-emerald-500 to-cyan-400',
  };
  return (
    <div
      className={cn(
        'h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800',
        className
      )}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          'h-full rounded-full bg-gradient-to-r transition-[width] duration-500 ease-out',
          barColors[tone]
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

/** Accessible non-hue-only status indicator using glyph + explicit text label */
export function StatusText({
  status,
}: {
  status:
    | 'Active'
    | 'Completed'
    | 'Review'
    | 'Draft'
    | 'Pending'
    | 'In Progress'
    | 'Synthesizing'
    | 'Validating'
    | 'Standby'
    | 'Running'
    | 'Scheduled'
    | 'In Lab'
    | 'Away';
}) {
  const map: Record<string, { glyph: string; color: string }> = {
    Active: { glyph: '●', color: 'text-emerald-600 dark:text-emerald-400' },
    Completed: { glyph: '✓', color: 'text-cyan-700 dark:text-cyan-400' },
    Review: { glyph: '◆', color: 'text-violet-600 dark:text-violet-400' },
    'In Progress': { glyph: '◐', color: 'text-blue-600 dark:text-blue-400' },
    Synthesizing: { glyph: '◐', color: 'text-blue-600 dark:text-blue-400' },
    Validating: { glyph: '◆', color: 'text-violet-600 dark:text-violet-400' },
    Running: { glyph: '◐', color: 'text-blue-600 dark:text-blue-400' },
    'In Lab': { glyph: '●', color: 'text-cyan-700 dark:text-cyan-400' },
    Pending: { glyph: '○', color: 'text-slate-500 dark:text-slate-400' },
    Standby: { glyph: '○', color: 'text-slate-500 dark:text-slate-400' },
    Scheduled: { glyph: '○', color: 'text-slate-500 dark:text-slate-400' },
    Draft: { glyph: '○', color: 'text-slate-500 dark:text-slate-400' },
    Away: { glyph: '○', color: 'text-amber-600 dark:text-amber-400' },
  };
  const cfg = map[status] ?? { glyph: '○', color: 'text-slate-500 dark:text-slate-400' };
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap', cfg.color)}>
      <span aria-hidden="true" className="text-[10px] leading-none">
        {cfg.glyph}
      </span>
      {status}
    </span>
  );
}

export function Avatar({
  src,
  initials,
  name,
  size = 'md',
}: {
  src?: string;
  initials: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [failed, setFailed] = useState(false);
  const dims = {
    sm: 'h-7 w-7 text-[11px]',
    md: 'h-9 w-9 text-xs',
    lg: 'h-12 w-12 text-sm',
  };

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={cn(
          dims[size],
          'rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700/80 shrink-0'
        )}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={cn(
        dims[size],
        'flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600/20 to-violet-600/25 font-display font-semibold text-blue-700 dark:text-blue-200 ring-1 ring-blue-500/25'
      )}
    >
      {initials}
    </div>
  );
}

export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = performance.now();
    const duration = 550;
    const from = Math.round(value * 0.45);
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-2xl',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative w-full animate-modal-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#111827]',
          maxWidth
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[76vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex w-full max-w-sm flex-col gap-2.5 pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.kind === 'success'
            ? CheckCircle2
            : toast.kind === 'warning'
            ? AlertTriangle
            : Info;
        const iconColor =
          toast.kind === 'success'
            ? 'text-emerald-600 dark:text-emerald-400'
            : toast.kind === 'warning'
            ? 'text-amber-600 dark:text-amber-400'
            : 'text-blue-600 dark:text-blue-400';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto animate-toast-in flex items-start gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-slate-700/80 dark:bg-[#111827]/95"
          >
            <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', iconColor)} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-14 text-center dark:border-slate-700/80 dark:bg-slate-900/40">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
        {icon}
      </div>
      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function SkeletonRows({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="animate-skeleton h-14 rounded-xl border border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/40"
        />
      ))}
    </div>
  );
}
