import { Home, ShoppingBag, Plus, Scale, TrendingUp } from 'lucide-react';
import { Card, MoneyInput, TextInput, formatMoney, DeleteButton } from './ui';
import { StringKey } from './i18n';
import { BudgetState, ExpenseItem, InvestmentItem, Lang, makeId, defaultInvestments } from './types';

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
  t: (k: StringKey) => string;
  currency: BudgetState['currency'];
  onChangeItem: (id: string, patch: Partial<ExpenseItem>) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}) {
  const headerBg = tone === 'teal' ? 'bg-[#11424E]' : 'bg-[#E87A24]';
  const totalPlanned = items.reduce((s, i) => s + i.planned, 0);
  const totalActual = items.reduce((s, i) => s + i.actual, 0);

  return (
    <Card className="bg-white border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${headerBg}`}>
          {icon}
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#11424E]">{title}</h3>
      </div>

      <div className="space-y-2">
        <div className={`grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_115px_115px_36px] gap-2 px-2 py-2 rounded-lg ${headerBg} text-white text-[11px] font-semibold`}>
          <span>{t('category')}</span>
          <span className="text-right">{t('planned')}</span>
          <span className="text-right">{t('actual')}</span>
          <span />
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_115px_115px_36px] gap-2 items-center"
          >
            <TextInput
              value={item.label}
              label="Category name"
              onChange={(v) => onChangeItem(item.id, { label: v })}
            />
            <MoneyInput
              value={item.planned}
              currency={currency}
              label="Planned amount"
              compact
              onChange={(v) => onChangeItem(item.id, { planned: v })}
            />
            <MoneyInput
              value={item.actual}
              currency={currency}
              label="Actual amount"
              compact
              onChange={(v) => onChangeItem(item.id, { actual: v })}
            />
            <DeleteButton label="Delete item" onClick={() => onDelete(item.id)} />
          </div>
        ))}
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#11424E] hover:text-[#E87A24] transition mt-2 px-1"
        >
          <Plus size={15} /> {t('addItem')}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-lg bg-[#FBF5E6] px-3 py-2 border border-[#11424E]/15">
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-medium">{t('totalPlanned')}</p>
          <p className="font-bold text-[#11424E] tabular-nums">{formatMoney(totalPlanned, currency)}</p>
        </div>
        <div
          className={`rounded-lg px-3 py-2 ${
            totalActual > totalPlanned && totalPlanned > 0
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-teal-50 text-[#11424E] border border-teal-200'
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
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const investmentsList =
    state.investments && state.investments.length > 0 ? state.investments : defaultInvestments();

  const sinkingMonthly = state.sinkingFunds.reduce(
    (s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0),
    0
  );
  const essentialsPlanned = state.essentials.reduce((s, i) => s + i.planned, 0);
  const lifestylePlanned = state.lifestyle.reduce((s, i) => s + i.planned, 0);
  const investmentsPlanned = investmentsList.reduce((s, i) => s + i.planned, 0);
  const emergency = state.emergencyMonthly;
  const dreamSavings = state.dreams.reduce(
    (s, d) => s + (d.price > 0 && d.months > 0 ? d.price / d.months : 0),
    0
  );

  const allocated =
    essentialsPlanned + lifestylePlanned + investmentsPlanned + sinkingMonthly + emergency + dreamSavings;
  const left = state.salary - allocated;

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

  const handleInvChange = (id: string, patch: Partial<InvestmentItem>) => {
    update((prev) => {
      const current =
        prev.investments && prev.investments.length > 0 ? prev.investments : defaultInvestments();
      return {
        ...prev,
        investments: current.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      };
    });
  };

  const handleInvAdd = () => {
    update((prev) => {
      const current =
        prev.investments && prev.investments.length > 0 ? prev.investments : defaultInvestments();
      return {
        ...prev,
        investments: [
          ...current,
          { id: makeId(), label: '', planned: 0, actual: 0, totalPortfolio: 0 },
        ],
      };
    });
  };

  const handleInvDelete = (id: string) => {
    update((prev) => {
      const current =
        prev.investments && prev.investments.length > 0 ? prev.investments : defaultInvestments();
      return {
        ...prev,
        investments: current.filter((i) => i.id !== id),
      };
    });
  };

  const essHandlers = makeHandlers('essentials');
  const lifeHandlers = makeHandlers('lifestyle');
  return (
    <div className="space-y-5 animate-fade-up">
      <Card className="bg-[#11424E] text-white border-2 border-[#E87A24]">
        <label className="block">
          <span className="text-sm font-bold text-[#FBF5E6]">{t('monthlySalary')}</span>
          <p className="text-xs text-teal-200 mt-0.5">
            {pick(
              'Type your exact monthly take-home income below:',
              'உங்கள் மாத நிகர சம்பளத்தைக் கீழே டைப் செய்யுங்கள்:'
            )}
          </p>
          <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 border-2 border-[#E87A24]">
            <span className="text-xl font-extrabold text-[#11424E]">
              {formatMoney(0, state.currency).replace(/[\d.,]/g, '')}
            </span>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              step="100"
              value={state.salary === 0 ? '' : state.salary}
              placeholder="50000"
              aria-label={t('monthlySalary')}
              onChange={(e) => {
                const val = e.target.value === '' ? 0 : Math.max(0, Number(e.target.value));
                update((prev) => ({ ...prev, salary: isNaN(val) ? 0 : val }));
              }}
              className="w-full bg-transparent text-2xl font-extrabold text-[#11424E] placeholder-slate-300 outline-none tabular-nums"
            />
          </div>
        </label>
      </Card>

      <ExpenseTable
        title={t('essentials')}
        icon={<Home size={18} />}
        items={state.essentials}
        tone="teal"
        t={t}
        currency={state.currency}
        {...essHandlers}
      />

      <ExpenseTable
        title={t('lifestyle')}
        icon={<ShoppingBag size={18} />}
        items={state.lifestyle}
        tone="orange"
        t={t}
        currency={state.currency}
        {...lifeHandlers}
      />

      <Card className="bg-white border border-slate-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#11424E] text-white">
            <TrendingUp size={18} />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#11424E]">
              {pick(
                'Savings & Investments (SIP, Gold, RD)',
                'சேமிப்பு & முதலீடுகள் (SIP, தங்கம், RD)'
              )}
            </h3>
            <p className="text-xs text-slate-500">
              {pick(
                'Pay yourself first — track monthly investments',
                'முதலில் உங்களுக்குச் சேமியுங்கள் — மாதாந்திர முதலீடுகளைக் கண்காணியுங்கள்'
              )}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_115px_115px_36px] gap-2 px-2 py-2 rounded-lg bg-[#11424E] text-white text-[11px] font-semibold">
            <span>{pick('Investment Type', 'முதலீட்டு வகை')}</span>
            <span className="text-right">{t('planned')}</span>
            <span className="text-right">{pick('Invested', 'முதலீடு')}</span>
            <span />
          </div>
          {investmentsList.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[1fr_88px_88px_32px] sm:grid-cols-[1fr_115px_115px_36px] gap-2 items-center"
            >
              <TextInput
                value={item.label}
                label="Investment name"
                onChange={(v) => handleInvChange(item.id, { label: v })}
              />
              <MoneyInput
                value={item.planned}
                currency={state.currency}
                label="Investment planned"
                compact
                onChange={(v) => handleInvChange(item.id, { planned: v })}
              />
              <MoneyInput
                value={item.actual}
                currency={state.currency}
                label="Investment actual"
                compact
                onChange={(v) => handleInvChange(item.id, { actual: v })}
              />
              <DeleteButton label="Delete investment" onClick={() => handleInvDelete(item.id)} />
            </div>
          ))}
          <button
            type="button"
            onClick={handleInvAdd}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#11424E] hover:text-[#E87A24] transition mt-2 px-1"
          >
            <Plus size={15} /> {t('addItem')}
          </button>
        </div>
      </Card>

      <Card
        className={
          left === 0 && state.salary > 0
            ? 'ring-2 ring-emerald-600 bg-white'
            : left < 0
              ? 'ring-2 ring-red-600 bg-white'
              : 'bg-white'
        }
      >
        <div className="flex items-center gap-2 mb-3">
          <Scale size={18} className="text-[#11424E]" />
          <h3 className="font-bold text-[#11424E]">{t('budgetSummary')}</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
          <div className="rounded-lg bg-[#FBF5E6] px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">{t('allocated')}</p>
            <p className="font-bold text-[#11424E] tabular-nums">
              {formatMoney(allocated, state.currency)}
            </p>
          </div>
          <div className="rounded-lg bg-[#FBF5E6] px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">
              {pick('Investments', 'முதலீடுகள்')}
            </p>
            <p className="font-bold text-[#11424E] tabular-nums">
              {formatMoney(investmentsPlanned, state.currency)}
            </p>
          </div>
          <div className="rounded-lg bg-[#FBF5E6] px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">
              {t('sinkingFundsShort')}
            </p>
            <p className="font-bold text-[#11424E] tabular-nums">
              {formatMoney(sinkingMonthly, state.currency)}
            </p>
          </div>
          <div className="rounded-lg bg-[#FBF5E6] px-3 py-2">
            <p className="text-[11px] uppercase text-slate-500 font-medium">{t('dreamsShort')}</p>
            <p className="font-bold text-[#11424E] tabular-nums">
              {formatMoney(dreamSavings, state.currency)}
            </p>
          </div>
        </div>
        <div
          className={`mt-3 rounded-xl px-4 py-3 text-center font-bold ${
            left === 0 && state.salary > 0
              ? 'bg-emerald-600 text-white'
              : left < 0
                ? 'bg-red-600 text-white'
                : 'bg-[#E87A24] text-white'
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

