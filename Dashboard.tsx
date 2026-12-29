import { Award, PieChart, Sparkles, CheckSquare, Square } from 'lucide-react';
import { Card, formatMoney } from './ui';
import { StringKey } from './i18n';
import { BudgetState, Lang, defaultInvestments } from './types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update?: (updater: (prev: BudgetState) => BudgetState) => void;
}

export function computeCertaintyScore(state: BudgetState): number {
  let score = 0;
  const essentialsPlanned = state.essentials.reduce((s, i) => s + i.planned, 0);
  if (state.salary > 0) score += 15;
  if (essentialsPlanned > 0) score += 15;
  if (state.lifestyle.some((i) => i.planned > 0)) score += 10;
  if ((state.investments || []).some((i) => i.planned > 0)) score += 10;
  if (state.sinkingFunds.length > 0) score += 15;
  if (state.emergencyMonthly > 0) score += 15;
  if (state.emergencySaved > 0) score += 10;
  if (state.dreams.some((d) => d.price > 0)) score += 10;
  return Math.min(100, score);
}

const DAILY_ITEMS = [
  { id: 'd1', en: '1. Recorded monthly income', ta: '1. மாத வருமானம் பதிந்தேன்' },
  { id: 'd2', en: '2. Logged today’s essential expenses', ta: '2. இன்றைய அவசியச் செலவு பதிந்தேன்' },
  { id: 'd3', en: '3. Checked lifestyle spending limit', ta: '3. விருப்பச் செலவு வரம்பு பார்த்தேன்' },
  { id: 'd4', en: '4. Invested in SIP / Gold / RD', ta: '4. SIP / தங்கம் முதலீடு செய்தேன்' },
  { id: 'd5', en: '5. Contributed to Emergency Fund', ta: '5. அவசர நிதியில் பணம் சேர்த்தேன்' },
  { id: 'd6', en: '6. Allocated 1-Year Sinking Funds', ta: '6. 1-வருடச் செலவு நிதி ஒதுக்கினேன்' },
  { id: 'd7', en: '7. Saved towards Dream Goals', ta: '7. கனவு இலக்குக்குப் பணம் சேர்த்தேன்' },
  { id: 'd8', en: '8. Balanced unassigned money to zero', ta: '8. மீதம் 0 ஆகும்வரை திட்டமிட்டேன்' },
];

export default function Dashboard({ lang, t, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const score = computeCertaintyScore(state);
  const investmentsList =
    state.investments && state.investments.length > 0 ? state.investments : defaultInvestments();

  const essPlanned = state.essentials.reduce((s, i) => s + i.planned, 0);
  const lifePlanned = state.lifestyle.reduce((s, i) => s + i.planned, 0);
  const invPlanned = investmentsList.reduce((s, i) => s + i.planned, 0);
  const sinkPlanned = state.sinkingFunds.reduce(
    (s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0),
    0
  );
  const emgPlanned = state.emergencyMonthly;
  const emgSinkPlanned = sinkPlanned + emgPlanned;
  const dreamPlanned = state.dreams.reduce(
    (s, d) => s + (d.price > 0 && d.months > 0 ? d.price / d.months : 0),
    0
  );

  const essActual = state.essentials.reduce((s, i) => s + i.actual, 0);
  const lifeActual = state.lifestyle.reduce((s, i) => s + i.actual, 0);
  const invActual = investmentsList.reduce((s, i) => s + i.actual, 0);
  const emgSinkActual = sinkPlanned + emgPlanned;
  const dreamActual = dreamPlanned;

  const totalPlanned = essPlanned + lifePlanned + invPlanned + emgSinkPlanned + dreamPlanned;
  const totalActual = essActual + lifeActual + invActual + emgSinkActual + dreamActual;
  const unassigned = state.salary - totalPlanned;
  const wantsSavings = Math.max(0, lifePlanned - lifeActual);
  const totalSurplus = Math.max(0, unassigned) + wantsSavings;

  const pct = (val: number) =>
    state.salary > 0 ? `${((val / state.salary) * 100).toFixed(1)}%` : '0.0%';

  const buckets = [
    { name: pick('🔵 1. Needs', '🔵 1. அவசியம் (Needs)'), planned: essPlanned, actual: essActual, rule: '50%' },
    { name: pick('🟠 2. Wants', '🟠 2. விருப்பம் (Wants)'), planned: lifePlanned, actual: lifeActual, rule: '15%' },
    { name: pick('🟢 3. Investments', '🟢 3. முதலீடு'), planned: invPlanned, actual: invActual, rule: '20%' },
    { name: pick('🛡️ 4. Emergency & 1-Yr', '🛡️ 4. அவசர & 1-வருட நிதி'), planned: emgSinkPlanned, actual: emgSinkActual, rule: '10%' },
    { name: pick('⭐ 5. Dream Goals', '⭐ 5. கனவு இலக்குகள்'), planned: dreamPlanned, actual: dreamActual, rule: '5%' },
  ];

  const checks = state.dailyChecks || { d1: true, d2: true, d3: true, d4: true };
  const completedCount = DAILY_ITEMS.filter((item) => checks[item.id]).length;

  const toggleDaily = (id: string) => {
    if (!update) return;
    update((prev) => ({
      ...prev,
      dailyChecks: { ...(prev.dailyChecks || {}), [id]: !checks[id] },
    }));
  };
  return (
    <div className="space-y-5 animate-fade-up">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="bg-[#11424E] text-white border-0 p-4">
          <p className="text-[11px] uppercase text-teal-200 font-semibold">{pick('Monthly Income', 'மாத வருமானம்')}</p>
          <p className="text-xl font-extrabold mt-1 tabular-nums">{formatMoney(state.salary, state.currency)}</p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase text-slate-500 font-semibold">{pick('Total Planned', 'மொத்த திட்டம்')}</p>
          <p className="text-xl font-extrabold text-[#11424E] mt-1 tabular-nums">{formatMoney(totalPlanned, state.currency)}</p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase text-slate-500 font-semibold">{pick('Unassigned', 'திட்டமிடாத பணம்')}</p>
          <p className={`text-xl font-extrabold mt-1 tabular-nums ${unassigned < 0 ? 'text-red-600' : 'text-[#E87A24]'}`}>
            {formatMoney(unassigned, state.currency)}
          </p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase text-slate-500 font-semibold">{pick('Actual Spent/Saved', 'உண்மைச் செலவு/சேமிப்பு')}</p>
          <p className="text-xl font-extrabold text-emerald-700 mt-1 tabular-nums">{formatMoney(totalActual, state.currency)}</p>
        </Card>
      </div>

      <Card className="bg-white border border-slate-200 overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <PieChart size={20} className="text-[#11424E]" />
          <h3 className="font-extrabold text-[#11424E] text-base">
            {pick('5-Bucket Money Allocation (50-15-20-10-5 Rule)', '5-பிரிவு பணப் பங்கீடு (50-15-20-10-5 விதி)')}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#11424E] text-white">
                <th className="p-2.5">{pick('Category', 'பிரிவு')}</th>
                <th className="p-2.5 text-right">{pick('Planned', 'திட்டம்')}</th>
                <th className="p-2.5 text-right">{pick('Plan %', 'திட்ட %')}</th>
                <th className="p-2.5 text-right">{pick('Actual', 'உண்மை')}</th>
                <th className="p-2.5 text-right">{pick('Act %', 'உண்மை %')}</th>
                <th className="p-2.5 text-right">{pick('Rule %', 'விதி %')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {buckets.map((b, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FBF5E6]/50'}>
                  <td className="p-2.5 font-bold text-[#11424E]">{b.name}</td>
                  <td className="p-2.5 text-right tabular-nums">{formatMoney(b.planned, state.currency)}</td>
                  <td className="p-2.5 text-right tabular-nums text-slate-600">{pct(b.planned)}</td>
                  <td className="p-2.5 text-right tabular-nums">{formatMoney(b.actual, state.currency)}</td>
                  <td className="p-2.5 text-right tabular-nums text-slate-600">{pct(b.actual)}</td>
                  <td className="p-2.5 text-right tabular-nums font-bold text-[#E87A24]">{b.rule}</td>
                </tr>
              ))}
              <tr className="bg-[#11424E] text-white font-bold">
                <td className="p-2.5">{pick('TOTAL ALLOCATED', 'மொத்த ஒதுக்கீடு')}</td>
                <td className="p-2.5 text-right tabular-nums">{formatMoney(totalPlanned, state.currency)}</td>
                <td className="p-2.5 text-right tabular-nums">{pct(totalPlanned)}</td>
                <td className="p-2.5 text-right tabular-nums">{formatMoney(totalActual, state.currency)}</td>
                <td className="p-2.5 text-right tabular-nums">{pct(totalActual)}</td>
                <td className="p-2.5 text-right">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="bg-[#FBF5E6] border-2 border-[#E87A24]">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={20} className="text-[#E87A24]" />
          <h3 className="font-extrabold text-[#11424E] text-base">
            {pick('Smart Surplus Router', '💡 உபரிப் பண வழிகாட்டி (Smart Surplus Router)')}
          </h3>
        </div>
        <div className="rounded-xl bg-white p-3 mb-3 border border-[#E87A24]/30 flex items-center justify-between">
          <span className="text-sm font-bold text-[#11424E]">{pick('Total Surplus Available:', 'மொத்த உபரிப் பணம்:')}</span>
          <span className="text-lg font-extrabold text-[#E87A24] tabular-nums">{formatMoney(totalSurplus, state.currency)}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg bg-[#11424E] text-white p-3">
            <p className="text-teal-200 font-semibold">{pick('🛡️ Emergency Fund (50%)', '🛡️ அவசர நிதிக்கு (50%)')}</p>
            <p className="text-base font-extrabold mt-1 tabular-nums">{formatMoney(totalSurplus * 0.5, state.currency)}</p>
          </div>
          <div className="rounded-lg bg-[#1B5E6E] text-white p-3">
            <p className="text-teal-200 font-semibold">{pick('🟢 Investments (30%)', '🟢 முதலீட்டுக்கு (30%)')}</p>
            <p className="text-base font-extrabold mt-1 tabular-nums">{formatMoney(totalSurplus * 0.3, state.currency)}</p>
          </div>
          <div className="rounded-lg bg-[#E87A24] text-white p-3">
            <p className="text-orange-100 font-semibold">{pick('⭐ Dream Goals (20%)', '⭐ கனவு இலக்குக்கு (20%)')}</p>
            <p className="text-base font-extrabold mt-1 tabular-nums">{formatMoney(totalSurplus * 0.2, state.currency)}</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-[#11424E] text-base">
              {pick('🔥 Daily 30-Second Check-In', '🔥 தினசரி 30-வினாடி சரிபார்ப்பு')}
            </h3>
            <span className="rounded-full bg-[#E87A24] px-3 py-1 text-xs font-extrabold text-white">
              {completedCount} / 8
            </span>
          </div>
          <div className="space-y-2">
            {DAILY_ITEMS.map((item) => {
              const checked = Boolean(checks[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleDaily(item.id)}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs sm:text-sm transition border ${
                    checked
                      ? 'bg-[#FBF5E6] border-[#E87A24]/50 text-[#11424E] font-bold'
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {checked ? <CheckSquare size={18} className="text-[#E87A24] shrink-0" /> : <Square size={18} className="text-slate-400 shrink-0" />}
                  <span>{lang === 'ta' ? item.ta : item.en}</span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#11424E] to-[#1B5E6E] text-white border-0">
          <div className="flex items-center gap-2 mb-2">
            <Award size={20} className="text-[#E87A24]" />
            <h3 className="font-bold">{t('hopeVsCertainty')}</h3>
          </div>
          <p className="text-xs text-teal-100 mb-4">{t('scoreIntro')}</p>
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24 shrink-0">
              <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#E87A24"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(score / 100) * 2 * Math.PI * 34} ${2 * Math.PI * 34}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{score}</div>
            </div>
            <div className="text-sm space-y-1">
              <p className="text-teal-200 text-xs">{pick('Current Stage', 'தற்போதைய நிலை')}</p>
              <p className="text-3xl font-extrabold text-[#FBF5E6]">
                {score < 40 ? pick('Hope', 'நம்பிக்கை') : score < 75 ? pick('Progress', 'முன்னேற்றம்') : pick('Certainty', 'உறுதி')}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}


