import { useState } from 'react';
import { TrendingUp, Calendar } from 'lucide-react';
import { formatMoney } from './ui';
import { BudgetState, Lang } from './types';

interface Props {
  lang: Lang;
  state: BudgetState;
}

export default function WealthMultiplier({ lang, state }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const [sip, setSip] = useState(1500);
  const [stepUp, setStepUp] = useState(10);
  const [rate, setRate] = useState(12);

  // 20-Year Step-up SIP Calculation
  let corpus = 0;
  let totalInvested = 0;
  let currentSip = sip;
  const rows: { yr: number; sip: number; invested: number; corpus: number; passive: number }[] = [];

  for (let yr = 1; yr <= 20; yr++) {
    for (let m = 1; m <= 12; m++) {
      corpus = (corpus + currentSip) * (1 + rate / 100 / 12);
      totalInvested += currentSip;
    }
    rows.push({
      yr,
      sip: Math.round(currentSip),
      invested: Math.round(totalInvested),
      corpus: Math.round(corpus),
      passive: Math.round((corpus * 0.06) / 12),
    });
    currentSip = currentSip * (1 + stepUp / 100);
  }

  // Dream Achievement Date (@ 7% annual return)
  const getDreamDate = (price: number, monthly: number) => {
    if (monthly <= 0 || price <= 0) return pick('Allocate amount', 'தொகை ஒதுக்கவும்');
    const r = 0.07 / 12;
    const months = Math.ceil(Math.log((price * r) / monthly + 1) / Math.log(1 + r));
    const target = new Date();
    target.setMonth(target.getMonth() + months);
    return `${months} ${pick('mos', 'மாதம்')} (${target.toLocaleString('en-US', { month: 'short', year: 'numeric' })})`;
  };

  return (
    <div className="space-y-5 mt-6">
      {/* Dream Date Calculator (@ 7%) */}
      {state.dreams.length > 0 && (
        <div className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={20} className="text-[#E87A24]" />
            <h3 className="font-extrabold text-base text-[#11424E]">
              {pick('📅 Dream Achievement Date (@ 7% Return)', '📅 கனவு நனவாகும் தேதி கணிப்பான் (7% வருமானத்தில்)')}
            </h3>
          </div>
          <div className="space-y-2 text-xs sm:text-sm">
            {state.dreams.map((d) => {
              const monthly = d.months > 0 ? d.price / d.months : 0;
              return (
                <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-[#FBF5E6]">
                  <span className="font-bold text-[#11424E]">{d.label}</span>
                  <span className="font-extrabold text-[#E87A24]">{getDreamDate(d.price, monthly)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 20-Year HNI Step-up SIP Wealth Multiplier */}
      <div className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={20} className="text-[#11424E]" />
          <h3 className="font-extrabold text-base text-[#11424E]">
            {pick('📈 20-Year HNI Wealth Multiplier (Step-Up SIP)', '📈 20-ஆண்டு HNI செல்வப் பெருக்கி')}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
          <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
            <label className="block font-bold text-slate-600">{pick('Start SIP', 'ஆரம்ப SIP')}</label>
            <input type="number" value={sip} onChange={(e) => setSip(Math.max(0, Number(e.target.value)))} className="w-full mt-1 font-extrabold text-[#11424E] bg-white p-1.5 rounded border" />
          </div>
          <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
            <label className="block font-bold text-slate-600">{pick('Step-up %', 'ஆண்டு உயர்வு %')}</label>
            <input type="number" value={stepUp} onChange={(e) => setStepUp(Math.max(0, Number(e.target.value)))} className="w-full mt-1 font-extrabold text-[#11424E] bg-white p-1.5 rounded border" />
          </div>
          <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
            <label className="block font-bold text-slate-600">{pick('Return %', 'லாபம் %')}</label>
            <input type="number" value={rate} onChange={(e) => setRate(Math.max(1, Number(e.target.value)))} className="w-full mt-1 font-extrabold text-[#11424E] bg-white p-1.5 rounded border" />
          </div>
        </div>

        <div className="overflow-x-auto max-h-72">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#11424E] text-white sticky top-0">
                <th className="p-2">{pick('Yr', 'ஆண்டு')}</th>
                <th className="p-2 text-right">{pick('Monthly SIP', 'மாத SIP')}</th>
                <th className="p-2 text-right">{pick('Wealth Value', 'மொத்த செல்வம்')}</th>
                <th className="p-2 text-right">{pick('Passive/Mo (@6%)', 'மாத Passive வருமானம்')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.yr} className={r.yr % 2 === 0 ? 'bg-[#FBF5E6]/50' : 'bg-white'}>
                  <td className="p-2 font-bold text-[#11424E]">{r.yr}</td>
                  <td className="p-2 text-right tabular-nums">{formatMoney(r.sip, state.currency)}</td>
                  <td className="p-2 text-right tabular-nums font-bold text-[#11424E]">{formatMoney(r.corpus, state.currency)}</td>
                  <td className="p-2 text-right tabular-nums font-bold text-[#E87A24]">{formatMoney(r.passive, state.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
