import { Award, PieChart, Sparkles, CheckSquare, Square, ArrowRight } from 'lucide-react';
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

const PALETTE = ['#11424E', '#E87A24', '#1B5E6E', '#F59E0B', '#2E7D32'];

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

  // Planned amounts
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

  // Actual amounts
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
    {
      name: pick('🔵 1. Needs (Essentials)', '🔵 1. அவசியம் (Needs)'),
      planned: essPlanned,
      actual: essActual,
      rule: '50%',
    },
    {
      name: pick('🟠 2. Wants (Lifestyle)', '🟠 2. விருப்பம் (Wants)'),
      planned: lifePlanned,
      actual: lifeActual,
      rule: '15%',
    },
    {
      name: pick('🟢 3. Savings & Investments', '🟢 3. சேமிப்பு & முதலீடு'),
      planned: invPlanned,
      actual: invActual,
      rule: '20%',
    },
    {
      name: pick('🛡️ 4. Emergency & 1-Yr Funds', '🛡️ 4. அவசர & 1-வருட நிதி'),
      planned: emgSinkPlanned,
      actual: emgSinkActual,
      rule: '10%',
    },
    {
      name: pick('⭐ 5. Dream & Life Goals', '⭐ 5. கனவு இலக்குகள்'),
      planned: dreamPlanned,
      actual: dreamActual,
      rule: '5%',
    },
  ];

  // Pie Chart slices
  const slices = buckets.filter((b) => b.planned > 0);
  const totalSlices = slices.reduce((s, x) => s + x.planned, 0);
  let offset = 0;
  const R = 60;
  const C = 2 * Math.PI * R;

  // Daily 30-second check-in
  const checks = state.dailyChecks || { d1: true, d2: true, d3: true, d4: true };
  const completedCount = DAILY_ITEMS.filter((item) => checks[item.id]).length;

  const toggleDaily = (id: string) => {
    if (!update) return;
    update((prev) => ({
      ...prev,
      dailyChecks: {
        ...(prev.dailyChecks || {}),
        [id]: !checks[id],
      },
    }));
  };

  return (
    <div className="space-y-5 animate-fade-up">
      {/* 1. MASTER KPI SUMMARY CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="bg-[#11424E] text-white border-0 p-4">
          <p className="text-[11px] uppercase tracking-wide text-teal-200 font-semibold">
            {pick('Monthly Income', 'மாத வருமானம்')}
          </p>
          <p className="text-xl sm:text-2xl font-extrabold mt-1 tabular-nums">
            {formatMoney(state.salary, state.currency)}
          </p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold">
            {pick('Total Planned', 'மொத்த திட்டம்')}
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-[#11424E] mt-1 tabular-nums">
            {formatMoney(totalPlanned, state.currency)}
          </p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold">
            {pick('Unassigned Money', 'திட்டமிடாத பணம்')}
          </p>
          <p
            className={`text-xl sm:text-2xl font-extrabold mt-1 tabular-nums ${
              unassigned < 0 ? 'text-red-600' : 'text-[#E87A24]'
            }`}
          >
            {formatMoney(unassigned, state.currency)}
          </p>
        </Card>
        <Card className="bg-white border border-slate-200 p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-semibold">
            {pick('Actual Spent & Saved', 'உண்மைச் செலவு & சேமிப்பு')}
          </p>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {formatMoney(totalActual, state.currency)}
          </p>
        </Card>
      </div>

      {/* 2. 5-BUCKET ALLOCATION TABLE */}
      <Card className="bg-white border border-slate-200 overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <PieChart size={20} className="text-[#11424E]" />
          <div>
            <h3 className="font-extrabold text-[#11424E] text-base sm:text-lg">
              {pick(
                '5-Bucket Money Allocation (Planned % vs Actual %)',
                '5-பிரிவு பணப் பங்கீடு (திட்டமிட்ட % vs உண்மை %)'
              )}
            </h3>
            <p className="text-xs text-slate-500">
              {pick(
                'Compare your allocation against the 50-15-20-10-5 rule',
                '50-15-20-10-5 விதியுடன் உங்கள் பட்ஜெட்டை ஒப்பிடுங்கள்'
              )}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#11424E] text-white">
                <th className="p-2.5 rounded-tl-lg">{pick('Category', 'பிரிவு')}</th>
                <th className="p-2.5 text-right">{pick('Planned', 'திட்டம்')}</th>
                <th className="p-2.5 text-right">{pick('Plan %', 'திட்ட %')}</th>
                <th className="p-2.5 text-right">{pick('Actual', 'உண்மை')}</th>
                <th className="p-2.5 text-right">{pick('Act %', 'உண்மை %')}</th>
                <th className="p-2.5 text-right rounded-tr-lg">{pick('Rule %', 'விதி %')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {buckets.map((b, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FBF5E6]/50'}>
                  <td className="p-2.5 font-bold text-[#11424E]">{b.name}</td>
                  <td className="p-2.5 text-right tabular-nums font-medium">
                    {formatMoney(b.planned, state.currency)}
                  </td>
                  <td className="p-2.5 text-right tabular-nums text-slate-600">{pct(b.planned)}</td>
                  <td className="p-2.5 text-right tabular-nums font-medium">
                    {formatMoney(b.actual, state.currency)}
                  </td>
                  <td className="p-2.5 text-right tabular-nums text-slate-600">{pct(b.actual)}</td>
                  <td className="p-2.5 text-right tabular-nums font-bold text-[#E87A24]">
                    {b.rule}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#11424E] text-white font-bold">
                <td className="p-2.5 rounded-bl-lg">
                  {pick('TOTAL ALLOCATED', 'மொத்த ஒதுக்கீடு')}
                </td>
                <td className="p-2.5 text-right tabular-nums">
                  {formatMoney(totalPlanned, state.currency)}
                </td>
                <td className="p-2.5 text-right tabular-nums">{pct(totalPlanned)}</td>
                <td className="p-2.5 text-right tabular-nums">
                  {formatMoney(totalActual, state.currency)}

      </Card>
    </div>
  );
}
