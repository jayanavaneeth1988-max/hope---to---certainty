import { Award, PieChart } from 'lucide-react';
import { Card, formatMoney, ProgressBar } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { BudgetState, Lang } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
}

export function computeCertaintyScore(state: BudgetState): number {
  let score = 0;
  const essentialsPlanned = state.essentials.reduce((s, i) => s + i.planned, 0);
  if (state.salary > 0) score += 15;
  if (essentialsPlanned > 0) score += 15;
  if (state.lifestyle.some((i) => i.planned > 0)) score += 10;
  if (state.sinkingFunds.length > 0) score += 15;
  if (state.emergencyMonthly > 0) score += 15;
  if (state.emergencySaved > 0) score += 10;
  if (state.dreams.some((d) => d.price > 0)) score += 10;
  const totalCheckItems = 16;
  const done = Object.values(state.checklist).filter(Boolean).length;
  score += Math.round((done / totalCheckItems) * 10);
  return Math.min(100, score);
}

const PALETTE = ['#114B5F', '#E86A17', '#2d7d82', '#F9A825', '#4d9da0', '#c9530a', '#7fbfc1', '#2E7D32'];

export default function Dashboard({ t, state }: Props) {
  const score = computeCertaintyScore(state);
  const essentials = state.essentials.reduce((s, i) => s + i.planned, 0);
  const lifestyle = state.lifestyle.reduce((s, i) => s + i.planned, 0);
  const sinking = state.sinkingFunds.reduce((s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0), 0);
  const emergency = state.emergencyMonthly;
  const dreams = state.dreams.reduce((s, d) => s + (d.price > 0 && d.months > 0 ? d.price / d.months : 0), 0);

  const slices = [
    { label: t('essentials'), value: essentials },
    { label: t('lifestyle'), value: lifestyle },
    { label: t('sinkingFundsShort'), value: sinking },
    { label: t('emergency'), value: emergency },
    { label: t('dreamsShort'), value: dreams },
  ].filter((s) => s.value > 0);

  const total = slices.reduce((s, x) => s + x.value, 0);

  // Pie chart via stroke-dasharray on circles
  let offset = 0;
  const R = 60;
  const C = 2 * Math.PI * R;

  const maxSlice = Math.max(...slices.map((s) => s.value), 1);

  return (
    <div className="space-y-5 animate-fade-up">
      <Card className="bg-gradient-to-br from-teal-700 to-teal-800 text-white border-0">
        <div className="flex items-center gap-2 mb-3">
          <Award size={20} />
          <h3 className="font-bold">{t('hopeVsCertainty')}</h3>
        </div>
        <p className="text-sm text-teal-100 mb-4">{t('scoreIntro')}</p>
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#E86A17"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(score / 100) * 2 * Math.PI * 34} ${2 * Math.PI * 34}`}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{score}</div>
          </div>
          <div className="text-sm space-y-1">
            <p className="text-teal-100">{t('hopeVsCertainty')}</p>
            <p className="text-3xl font-bold">{score < 40 ? 'Hope' : score < 75 ? 'Progress' : 'Certainty'}</p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <PieChart size={20} className="text-teal-700" />
          <h3 className="font-bold text-teal-700">{t('expenseDistribution')}</h3>
        </div>
        {total === 0 ? (
          <p className="text-sm text-slate-400 text-center py-8">{t('budgetSummary')} - 0</p>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0 -rotate-90">
              {slices.map((s, i) => {
                const frac = s.value / total;
                const dash = frac * C;
                const el = (
                  <circle
                    key={i}
                    cx="80"
                    cy="80"
                    r={R}
                    fill="none"
                    stroke={PALETTE[i % PALETTE.length]}
                    strokeWidth="28"
                    strokeDasharray={`${dash} ${C - dash}`}
                    strokeDashoffset={-offset}
                    className="transition-all duration-500"
                  />
                );
                offset += dash;
                return el;
              })}
            </svg>
            <div className="space-y-2 w-full">
              {slices.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="h-3 w-3 rounded-sm shrink-0" style={{ background: PALETTE[i % PALETTE.length] }} />
                  <span className="text-slate-600 flex-1">{s.label}</span>
                  <span className="font-semibold text-slate-800 tabular-nums">{formatMoney(s.value, state.currency)}</span>
                  <span className="text-xs text-slate-400 w-12 text-right tabular-nums">
                    {Math.round((s.value / total) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="font-bold text-teal-700 mb-4">{t('budgetSummary')}</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-600">{t('monthlySalary')}</span>
              <span className="font-bold tabular-nums">{formatMoney(state.salary, state.currency)}</span>
            </div>
            <ProgressBar value={essentials + lifestyle + sinking + emergency + dreams} max={state.salary || 1} tone="teal" />
          </div>
          {slices.map((s, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">{s.label}</span>
                <span className="font-semibold tabular-nums">{formatMoney(s.value, state.currency)}</span>
              </div>
              <ProgressBar value={s.value} max={maxSlice} tone={i % 2 === 0 ? 'teal' : 'orange'} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
