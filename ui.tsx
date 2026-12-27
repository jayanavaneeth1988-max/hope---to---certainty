import { ReactNode, useState } from 'react';
import { getCurrency, CurrencyCode } from '@/lib/types';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-card p-5 sm:p-6 ${className}`}>{children}</div>
  );
}

export function formatMoney(value: number, currency: CurrencyCode): string {
  const c = getCurrency(currency);
  const n = Math.round(value * 100) / 100;
  return `${c.symbol}${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

// While the field is focused, typing edits a plain string draft so every
// keystroke is preserved exactly; the parsed number is only committed to state.
export function useNumberDraft(value: number, onChange: (v: number) => void) {
  const [draft, setDraft] = useState<string | null>(null);

  const text = draft !== null ? draft : value === 0 ? '' : String(value);

  const handleChange = (raw: string) => {
    const cleaned = raw.replace(/,/g, '');
    if (!/^\d*\.?\d*$/.test(cleaned)) return;
    setDraft(cleaned);
    const n = Number(cleaned);
    onChange(Number.isFinite(n) && n > 0 ? n : 0);
  };

  const handleFocus = () => setDraft(value === 0 ? '' : String(value));
  const handleBlur = () => setDraft(null);

  return { text, handleChange, handleFocus, handleBlur };
}

interface MoneyInputProps {
  value: number;
  onChange: (v: number) => void;
  currency: CurrencyCode;
  label: string;
  compact?: boolean;
}

export function MoneyInput({ value, onChange, currency, label, compact }: MoneyInputProps) {
  const c = getCurrency(currency);
  const num = useNumberDraft(value, onChange);
  return (
    <label className="flex items-center gap-2">
      {!compact && <span className="sr-only">{label}</span>}
      <span className="text-slate-400 text-sm font-medium">{c.symbol}</span>
      <input
        type="text"
        inputMode="decimal"
        value={num.text}
        placeholder="0"
        aria-label={label}
        onChange={(e) => num.handleChange(e.target.value)}
        onFocus={num.handleFocus}
        onBlur={num.handleBlur}
        className={`w-full min-w-0 rounded-lg border border-slate-200 bg-white px-2 py-2 text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 ${
          compact ? 'text-sm' : 'text-base'
        }`}
      />
    </label>
  );
}

interface TextInputProps {
  value: string;
  onChange: (v: string) => void;
  label: string;
  placeholder?: string;
}

export function TextInput({ value, onChange, label, placeholder }: TextInputProps) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      aria-label={label}
      onChange={(e) => onChange(e.target.value)}
      className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 text-sm"
    />
  );
}

interface ProgressBarProps {
  value: number;
  max: number;
  tone?: 'teal' | 'green' | 'amber' | 'orange';
}

export function ProgressBar({ value, max, tone = 'teal' }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const tones: Record<string, string> = {
    teal: 'bg-teal-600',
    green: 'bg-hope-green',
    amber: 'bg-hope-amber',
    orange: 'bg-ember-400',
  };
  return (
    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${tones[tone]}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  tone?: 'teal' | 'orange';
}

export function SectionHeader({ title, subtitle, icon, tone = 'teal' }: SectionHeaderProps) {
  const toneCls = tone === 'teal' ? 'bg-teal-700 text-white' : 'bg-ember-400 text-white';
  return (
    <div className="flex items-center gap-3 mb-4">
      {icon && (
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneCls}`}>
          {icon}
        </div>
      )}
      <div>
        <h3 className="text-lg font-bold text-teal-700 leading-tight">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

interface StatTileProps {
  label: string;
  value: string;
  tone?: 'teal' | 'orange' | 'green' | 'red' | 'neutral';
}

export function StatTile({ label, value, tone = 'neutral' }: StatTileProps) {
  const tones: Record<string, string> = {
    teal: 'bg-teal-700 text-white',
    orange: 'bg-ember-400 text-white',
    green: 'bg-hope-green text-white',
    red: 'bg-hope-red text-white',
    neutral: 'bg-slate-50 text-slate-800',
  };
  const labelTones: Record<string, string> = {
    teal: 'text-teal-100',
    orange: 'text-ember-50',
    green: 'text-green-50',
    red: 'text-red-50',
    neutral: 'text-slate-500',
  };
  return (
    <div className={`rounded-xl px-4 py-3 ${tones[tone]}`}>
      <p className={`text-[11px] font-medium uppercase tracking-wide ${labelTones[tone]}`}>{label}</p>
      <p className="text-lg font-bold mt-0.5 tabular-nums">{value}</p>
    </div>
  );
}

export function DeleteButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="shrink-0 rounded-lg p-2 text-slate-300 transition hover:bg-hope-red/10 hover:text-hope-red"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      </svg>
    </button>
  );
}

