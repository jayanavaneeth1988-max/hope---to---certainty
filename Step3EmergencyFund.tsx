import { Shield, TrendingUp } from 'lucide-react';
import { Card, MoneyInput, formatMoney, ProgressBar, SectionHeader } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { BudgetState, Lang } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Step3EmergencyFund({ t, state, update }: Props) {
  const essentials = state.essentials.reduce((s, i) => s + i.planned, 0);
  const minTarget = essentials * 6;
  const idealTarget = essentials * 12;
  const monthly = state.emergencyMonthly;
  const saved = state.emergencySaved;

  const monthsToMin = monthly > 0 && saved < minTarget ? Math.ceil((minTarget - saved) / monthly) : saved >= minTarget ? 0 : -1;
  const monthsToIdeal = monthly > 0 && saved < idealTarget ? Math.ceil((idealTarget - saved) / monthly) : saved >= idealTarget ? 0 : -1;

  const fmtTime = (months: number) => {
    if (months === 0) return t('reached');
    if (months < 0) return t('na');
    const y = Math.floor(months / 12);
    const m = months % 12;
    if (y === 0) return `${m} ${t('months')}`;
    if (m === 0) return `${y} ${t('years')}`;
    return `${y} ${t('years')} ${m} ${t('months')}`;
  };

  const minPct = minTarget > 0 ? Math.min(100, (saved / minTarget) * 100) : 0;
  const idealPct = idealTarget > 0 ? Math.min(100, (saved / idealTarget) * 100) : 0;

  return (
    <div className="space-y-5 animate-fade-up">
      <Card>
        <SectionHeader title={t('step3')} icon={<Shield size={18} />} />
        <div className="rounded-xl bg-teal-50 px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-teal-700">{t('essentialFromStep1')}</span>
          <span className="text-lg font-bold text-teal-700 tabular-nums">{formatMoney(essentials, state.currency)}</span>
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-teal-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('minTarget')}</p>
            <p className="text-2xl font-bold text-teal-700 mt-1 tabular-nums">{formatMoney(minTarget, state.currency)}</p>
          </div>
          <div className="rounded-xl border border-ember-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('idealTarget')}</p>
            <p className="text-2xl font-bold text-ember-400 mt-1 tabular-nums">{formatMoney(idealTarget, state.currency)}</p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">{t('monthlyContribution')}</label>
            <MoneyInput
              value={monthly}
              currency={state.currency}
              label={t('monthlyContribution')}
              onChange={(v) => update((prev) => ({ ...prev, emergencyMonthly: v }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">{t('alreadySaved')}</label>
            <MoneyInput
              value={saved}
              currency={state.currency}
              label={t('alreadySaved')}
              onChange={(v) => update((prev) => ({ ...prev, emergencySaved: v }))}
            />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-teal-700" />
          <h3 className="font-bold text-teal-700">{t('emergencyProgress')}</h3>
        </div>

        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-slate-600">{t('minTarget')}</span>
              <span className="font-bold text-teal-700 tabular-nums">
                {formatMoney(Math.min(saved, minTarget), state.currency)} / {formatMoney(minTarget, state.currency)}
              </span>
            </div>
            <ProgressBar value={saved} max={minTarget} tone={minPct >= 100 ? 'green' : 'teal'} />
            <p className="mt-1.5 text-xs text-slate-500">
              {t('monthsToMin')}: <span className="font-semibold text-teal-700">{fmtTime(monthsToMin)}</span>
            </p>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-slate-600">{t('idealTarget')}</span>
              <span className="font-bold text-ember-400 tabular-nums">
                {formatMoney(Math.min(saved, idealTarget), state.currency)} / {formatMoney(idealTarget, state.currency)}
              </span>
            </div>
            <ProgressBar value={saved} max={idealTarget} tone={idealPct >= 100 ? 'green' : 'orange'} />
            <p className="mt-1.5 text-xs text-slate-500">
              {t('monthsToIdeal')}: <span className="font-semibold text-ember-400">{fmtTime(monthsToIdeal)}</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
