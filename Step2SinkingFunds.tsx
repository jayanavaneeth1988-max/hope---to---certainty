import { PiggyBank, Plus, CalendarClock } from 'lucide-react';
import { MoneyInput, TextInput, formatMoney, DeleteButton } from './ui';
import { StringKey } from './i18n';
import { BudgetState, Lang, SinkingFund, makeId } from './types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

const MONTH_OPTIONS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function Step2SinkingFunds({ lang, t, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);

  const handleChange = (id: string, patch: Partial<SinkingFund>) => {
    update((prev) => ({
      ...prev,
      sinkingFunds: prev.sinkingFunds.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  };

  const handleAdd = () => {
    update((prev) => ({
      ...prev,
      sinkingFunds: [
        ...prev.sinkingFunds,
        { id: makeId(), label: '', total: 0, month: 12 },
      ],
    }));
  };

  const handleDelete = (id: string) => {
    update((prev) => ({
      ...prev,
      sinkingFunds: prev.sinkingFunds.filter((f) => f.id !== id),
    }));
  };

  const totalAnnualTarget = state.sinkingFunds.reduce((s, f) => s + f.total, 0);
  const totalMonthlySave = state.sinkingFunds.reduce(
    (s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0),
    0
  );

  return (
    <div className="space-y-5 animate-fade-up">
      {/* தலைப்புப் பெட்டி */}
      <div
        className="rounded-2xl p-5 border-2 shadow-sm"
        style={{ backgroundColor: '#11424E', borderColor: '#E87A24', color: '#FFFFFF' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: '#E87A24', color: '#FFFFFF' }}
          >
            <PiggyBank size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold" style={{ color: '#FBF5E6' }}>
              {t('step2')}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: '#CCFBF1' }}>
              {pick(
                'Plan ahead for non-monthly expenses! Choose 1 to 12 months based on when the bill comes.',
                'திடீர் சுமை இல்லாமல் சேமியுங்கள்! செலவு வரும் காலத்திற்கு ஏற்ப 1 முதல் 12 மாதங்கள் வரை தேர்ந்தெடுங்கள்.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* செலவுகள் பட்டியல் */}
      <div className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 mb-1">
          <CalendarClock size={16} style={{ color: '#E87A24' }} />
          <span>
            {pick(
              'Select duration (1 to 12 months) — Monthly saving is calculated automatically:',
              'கால அளவை (1 முதல் 12 மாதங்கள்) தேர்ந்தெடுங்கள் — மாதாந்திர சேமிப்பு தானாகக் கணக்கிடப்படும்:'
            )}
          </span>
        </div>

        {state.sinkingFunds.map((fund) => {
          const monthsCount = fund.month > 0 ? fund.month : 12;
          const monthlyNeeded = fund.total > 0 ? fund.total / monthsCount : 0;

          return (
            <div
              key={fund.id}
              className="rounded-xl p-3.5 border border-slate-200 space-y-3"
              style={{ backgroundColor: '#FBF5E6' }}
            >
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <TextInput
                    value={fund.label}
                    label="Expense name"
                    placeholder={pick('e.g. School Fees, Insurance', 'உதா: பள்ளி கட்டணம், காப்பீடு')}
                    onChange={(v) => handleChange(fund.id, { label: v })}
                  />
                </div>
                <DeleteButton
                  label={`Delete ${fund.label}`}
                  onClick={() => handleDelete(fund.id)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {pick('Total Goal Amount', 'மொத்த இலக்குத் தொகை')}
                  </label>
                  <MoneyInput
                    value={fund.total}
                    currency={state.currency}
                    label="Total goal amount"
                    compact
                    onChange={(v) => handleChange(fund.id, { total: v })}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {pick('Duration (1–12 Months)', 'கால அளவு (1–12 மாதங்கள்)')}
                  </label>
                  <select
                    value={monthsCount}
                    aria-label="Duration in months"
                    onChange={(e) => handleChange(fund.id, { month: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-extrabold text-[#11424E] outline-none focus:border-[#E87A24] cursor-pointer"
                  >
                    {MONTH_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m} {pick(m === 1 ? 'Month (/1)' : `Months (/${m})`, m === 1 ? 'மாதம் (/1)' : `மாதங்கள் (/${m})`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  className="rounded-xl p-2.5 text-center border"
                  style={{ backgroundColor: '#FFFFFF', borderColor: '#E87A24' }}
                >
                  <p className="text-[11px] font-bold text-slate-500">
                    {pick('Save Per Month', 'மாதாந்திர சேமிப்பு')}
                  </p>
                  <p className="text-base font-extrabold tabular-nums mt-0.5" style={{ color: '#E87A24' }}>
                    {formatMoney(monthlyNeeded, state.currency)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1.5 text-sm font-bold text-[#11424E] hover:text-[#E87A24] transition pt-1"
        >
          <Plus size={16} /> {t('addItem')}
        </button>
      </div>

      {/* மொத்த சுருக்கம் */}
      <div
        className="rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{ backgroundColor: '#11424E', color: '#FFFFFF' }}
      >
        <div>
          <p className="text-xs" style={{ color: '#99F6E4' }}>
            {pick('Total Planned Expenses', 'மொத்த இலக்குத் தொகை')}
          </p>
          <p className="text-xl font-extrabold tabular-nums mt-0.5" style={{ color: '#FFFFFF' }}>
            {formatMoney(totalAnnualTarget, state.currency)}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs" style={{ color: '#99F6E4' }}>
            {pick('Total Monthly Allocation Needed', 'மொத்த மாதாந்திர ஒதுக்கீடு தேவை')}
          </p>
          <p className="text-2xl font-extrabold tabular-nums mt-0.5" style={{ color: '#E87A24' }}>
            {formatMoney(totalMonthlySave, state.currency)} / {pick('mo', 'மாதம்')}
          </p>
        </div>
      </div>
    </div>
  );
}

