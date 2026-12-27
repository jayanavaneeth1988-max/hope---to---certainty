import { Home, ShoppingBag, Plus, Scale } from 'lucide-react';
import { Card, MoneyInput, TextInput, formatMoney, DeleteButton, useNumberDraft } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { BudgetState, ExpenseItem, Lang, makeId } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

function ExpenseTable({
  title,
  icon,
  items,
  tone,
  lang,
  t,
  currency,
  onChangeItem,
  onAdd,
  onDelete,
}: {
  title: string;
  icon: React.ReactNode;
  items: ExpenseItem[];
  tone: 'teal' | 'orange';
  lang: Lang;
  t: (k: StringKey) => string;
  currency: BudgetState['currency'];
  onChangeItem: (id: string, patch: Partial<ExpenseItem>) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}) {
  const headerBg = tone === 'teal' ? 'bg-teal-700' : 'bg-ember-400';
  const totalPlanned = items.reduce((s, i) => s + i.planned, 0);
  const totalActual = items.reduce((s, i) => s + i.actual, 0);

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${
            tone === 'teal' ? 'bg-teal-700' : 'bg-ember-400'
          }`}
        >
          {icon}
        </div>
        <h3 className="text-base sm:text-lg font-bold text-teal-700">{title}</h3>
      </div>

      <div className="space-y-2">
        <div className={`grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_110px_110px_36px] gap-2 px-1 py-1.5 rounded-lg ${headerBg} text-white text-[11px] font-semibold`}>
          <span>{t('category')}</span>
          <span className="text-right">{t('planned')}</span>
          <span className="text-right">{t('actual')}</span>
          <span />
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_110px_110px_36px] gap-2 items-center"
          >
            <TextInput
              value={item.label}
              label={`${title} name`}
              onChange={(v) => onChangeItem(item.id, { label: v })}
            />
            <MoneyInput
              value={item.planned}
              currency={currency}
              label={`${item.label} planned`}
              compact
              onChange={(v) => onChangeItem(item.id, { planned: v })}
            />
            <MoneyInput
              value={item.actual}
              currency={currency}
              label={`${item.label} actual`}
              compact
              onChange={(v) => onChangeItem(item.id, { actual: v })}
            />
            <DeleteButton label={`${t('delete')} ${item.label}`} onClick={() => onDelete(item.id)} />
          </div>
        ))}
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600 transition mt-1 px-1"
        >
          <Plus size={15} /> {t('addItem')}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-lg bg-slate-50 px-3 py-2">
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-medium">{t('totalPlanned')}</p>
          <p className="font-bold text-teal-700 tabular-nums">{formatMoney(totalPlanned, currency)}</p>
        </div>
        <div
          className={`rounded-lg px-3 py-2 ${
            totalActual > totalPlanned && totalPlanned > 0
              ? 'bg-hope-red/10 text-hope-red'
              : 'bg-teal-50 text-teal-700'
          }`}
        >
          <p className="text-[11px] uppercase tracking-wide font-medium opacity-75">{t('totalActual')}</p>
          <p className="font-bold tabular-nums">{formatMoney(totalActual, currency)}</p>
        </div>
      </div>
    </Card>
  );
}

export default function Step1MonthlyBudget({ lang, t, state, update }: Props) {
  const sinkingMonthly = state.sinkingFunds.reduce((s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0), 0);
  const essentialsPlanned = state.essentials.reduce((s, i) => s + i.planned, 0);
  const lifestylePlanned = state.lifestyle.reduce((s, i) => s + i.planned, 0);
  const emergency = state.emergencyMonthly;
  const dreamSavings = state.dreams.reduce((s, d) => s + (d.price > 0 && d.months > 0 ? d.price / d.months : 0), 0);

  const allocated = essentialsPlanned + lifestylePlanned + sinkingMonthly + emergency + dreamSavings;
  const left = state.salary - allocated;

  const setItems = (key: 'essentials' | 'lifestyle', items: ExpenseItem[]) =>
    update((prev) => ({ ...prev, [key]: items }));

  const makeHandlers = (key: 'essentials' | 'lifestyle') => ({
    onChangeItem: (id: string, patch: Partial<ExpenseItem>) =>
      update((prev) => ({
        ...prev,
        [key]: prev[key].map((i) => (i.id === id ? { ...i, ...patch } : i)),
      })),
    onAdd: () =>
      update((prev) => ({
        ...prev,
        [key]: [...prev[key], { id: makeId(), label: '', planned: 0, actual: 0 }],
      })),
    onDelete: (id: string) =>
      update((prev) => ({ ...prev, [key]: prev[key].filter((i) => i.id !== id) })),
  });

  const essHandlers = makeHandlers('essentials');
  const lifeHandlers = makeHandlers('lifestyle');
  const salaryDraft = useNumberDraft(state.salary, (v) =>
    update((prev) => ({ ...prev, salary: v }))
  );

  return (
    <div className="space-y-5 animate-fade-up">
      <Card className="bg-teal-700 text-white border-0">
        <label className="block">
          <span className="text-sm font-medium text-teal-100">{t('monthlySalary')}</span>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-3 py-2.5 focus-within:bg-white/15 transition">
            <span className="text-xl font-bold">{formatMoney(0, state.currency).replace(/[\d.,]/g, '')}</span>
            <input
              type="text"
              inputMode="decimal"
              value={salaryDraft.text}
              placeholder="0"
              aria-label={t('monthlySalary')}
              onChange={(e) => salaryDraft.handleChange(e.target.value)}
              onFocus={salaryDraft.handleFocus}
              onBlur={salaryDraft.handleBlur}
              className="w-full bg-transparent text-2xl font-bold text-white placeholder-white/40 outline-none tabular-nums"
            />
          </div>
        </label>
      </Card>

      <ExpenseTable
        title={t('essentials')}
        icon={<Home size={18} />}
        items={state.essentials}
        tone="teal"
        lang={lang}
        t={t}
        currency={state.currency}
        {...essHandlers}
      />

      <ExpenseTable
        title={t('lifestyle')}
        icon={<ShoppingBag size={18} />}
        items={state.lifestyle}
        tone="orange"
        lang={lang}
        t={t}
        currency={state.currency}
        {...lifeHandlers}
      />

      <Card className={left === 0 ? 'ring-2 ring-hope-green' : left < 0 ? 'ring-2 ring-hope-red' : ''}>
        <div className="flex items-center gap-2 mb-3">
          <Scale size={18} className="text-teal-700" />
          <h3 className="font-bold text-teal-700">{t('budgetSummary')}</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">{t('allocated')}</p>
            <p className="font-bold tabular-nums">{formatMoney(allocated, state.currency)}</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">{t('sinkingFundsShort')}</p>
            <p className="font-bold tabular-nums">{formatMoney(sinkingMonthly, state.currency)}</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">{t('dreamsShort')}</p>
            <p className="font-bold tabular-nums">{formatMoney(dreamSavings, state.currency)}</p>
          </div>
        </div>
        <div
          className={`mt-3 rounded-xl px-4 py-3 text-center font-bold ${
            left === 0 && state.salary > 0
              ? 'bg-hope-green text-white'
              : left < 0
                ? 'bg-hope-red text-white'
                : 'bg-ember-50 text-ember-600'
          }`}
        >
          {left === 0 && state.salary > 0
            ? t('balanced')
            : left < 0
              ? t('overBudget')
              : `${t('salaryLeft')}: ${formatMoney(Math.abs(left), state.currency)}`}
        </div>
      </Card>
    </div>
  );
}
