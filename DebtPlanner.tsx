import { useState } from 'react';
import { Landmark, Plus, Trash2, Flame, Percent, ShieldAlert } from 'lucide-react';
import { formatMoney } from './ui';
import { BudgetState, Lang, makeId } from './types';

export interface DebtItem {
  id: string;
  name: string;
  type: string;
  totalAmount: number;
  paidSoFar: number;
  interestRate: number;
  monthlyEmi: number;
}

interface Props {
  lang: Lang;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

const DEBT_TYPES = [
  { en: 'Credit Card', ta: 'கிரெடிட் கார்டு' },
  { en: 'App / Instant Loan', ta: 'ஆப் கடன் (App Loan)' },
  { en: 'Personal Loan', ta: 'தனிநபர் கடன்' },
  { en: 'Jewel / Gold Loan', ta: 'நகைக் கடன்' },
  { en: 'Business Loan', ta: 'தொழில் கடன்' },
  { en: 'Housing Loan', ta: 'வீட்டுக் கடன்' },
];

export default function DebtPlanner({ lang, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const [strategy, setStrategy] = useState<'avalanche' | 'snowball'>('avalanche');
  const [name, setName] = useState('');
  const [type, setType] = useState('Personal Loan');
  const [totalAmount, setTotalAmount] = useState(0);
  const [paidSoFar, setPaidSoFar] = useState(0);
  const [interestRate, setInterestRate] = useState(14);
  const [monthlyEmi, setMonthlyEmi] = useState(0);

  const debts: DebtItem[] = (state as BudgetState & { debts?: DebtItem[] }).debts || [];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || totalAmount <= 0) return;
    const newItem: DebtItem = {
      id: makeId(),
      name: name.trim(),
      type,
      totalAmount,
      paidSoFar: Math.min(paidSoFar, totalAmount),
      interestRate,
      monthlyEmi,
    };
    update((prev) => ({
      ...prev,
      debts: [...debts, newItem],
    } as BudgetState));
    setName('');
    setTotalAmount(0);
    setPaidSoFar(0);
    setMonthlyEmi(0);
  };

  const handleDelete = (id: string) => {
    update((prev) => ({
      ...prev,
      debts: debts.filter((d) => d.id !== id),
    } as BudgetState));
  };

  const enriched = debts.map((d) => {
    const remaining = Math.max(0, d.totalAmount - d.paidSoFar);
    const monthsLeft = d.monthlyEmi > 0 ? Math.ceil(remaining / d.monthlyEmi) : null;
    return { ...d, remaining, monthsLeft };
  });

  const sortedDebts = [...enriched].sort((a, b) => {
    if (strategy === 'avalanche') return b.interestRate - a.interestRate;
    return a.remaining - b.remaining;
  });

  const totalRemainingDebt = enriched.reduce((s, d) => s + d.remaining, 0);
  const totalMonthlyEmi = enriched.reduce((s, d) => s + d.monthlyEmi, 0);
  return (
    <div className="space-y-5 animate-fade-up">
      <div className="rounded-2xl p-5 border-2 shadow-sm" style={{ backgroundColor: '#11424E', borderColor: '#E87A24', color: '#FFFFFF' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: '#E87A24' }}>
            <Landmark size={20} color="#FFFFFF" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold" style={{ color: '#FBF5E6' }}>
              {pick('💳 Debt Freedom Planner', '💳 கடன் விடுதலைத் திட்டம் (Debt Freedom)')}
            </h2>
            <p className="text-xs" style={{ color: '#CCFBF1' }}>
              {pick('Track every loan & choose your fastest payoff order', 'அனைத்துக் கடன்களையும் பதிந்து, எதை முதலில் அடைப்பது எனத் திட்டமிடுங்கள்')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl p-3 bg-white/10">
            <p className="text-xs" style={{ color: '#99F6E4' }}>{pick('Overall Remaining Debt', 'மொத்த மீதமுள்ள கடன்')}</p>
            <p className="text-xl font-extrabold mt-0.5 tabular-nums text-white">{formatMoney(totalRemainingDebt, state.currency)}</p>
          </div>
          <div className="rounded-xl p-3 bg-white/10">
            <p className="text-xs" style={{ color: '#99F6E4' }}>{pick('Total Monthly EMI', 'மாதாந்திர மொத்த EMI')}</p>
            <p className="text-xl font-extrabold mt-0.5 tabular-nums" style={{ color: '#E87A24' }}>{formatMoney(totalMonthlyEmi, state.currency)}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl p-4 border" style={{ backgroundColor: '#FBF5E6', borderColor: '#E87A24' }}>
        <p className="text-xs sm:text-sm font-bold flex items-start gap-2" style={{ color: '#11424E' }}>
          <ShieldAlert size={18} style={{ color: '#E87A24' }} className="shrink-0 mt-0.5" />
          <span>
            {pick(
              'Smart Rule: Loan interest is a guaranteed cost, while investment returns are never guaranteed. Paying off high-interest debt first is often your smartest, risk-free return! (Educational guide only).',
              'புத்திசாலித்தனமான விதி: கடன் வட்டி என்பது நிச்சயமான செலவு; முதலீட்டு லாபம் நிச்சயமற்றது. எனவே, அதிக வட்டி கடன்களை முதலில் அடைப்பதே சிறந்த, அபாயமில்லாத முதலீடு! (இது கல்வி வழிகாட்டல் மட்டுமே).'
            )}
          </span>
        </p>
      </div>

      <form onSubmit={handleAdd} className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-extrabold text-sm text-[#11424E]">{pick('+ Add a Loan / Credit Card', '+ புதிய கடன் விவரம் சேர்க்க')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Loan Type', 'கடன் வகை')}</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E] bg-[#FBF5E6]/40">
              {DEBT_TYPES.map((dt) => (
                <option key={dt.en} value={dt.en}>{lang === 'ta' ? dt.ta : dt.en}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Lender / Name', 'வங்கி / கடன் பெயர்')}</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={pick('e.g. HDFC Card, Gold Loan', 'உதா: நகைக் கடன், HDFC கார்டு')} className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E]" />
          </div>
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Total Loan Amount', 'மொத்தக் கடன் தொகை')}</label>
            <input type="number" min="0" value={totalAmount || ''} onChange={(e) => setTotalAmount(Number(e.target.value))} placeholder="100000" className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E]" />
          </div>
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Paid So Far', 'இதுவரை கட்டிய தொகை')}</label>
            <input type="number" min="0" value={paidSoFar || ''} onChange={(e) => setPaidSoFar(Number(e.target.value))} placeholder="25000" className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E]" />
          </div>
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Interest Rate (% p.a.)', 'ஆண்டு வட்டி விகிதம் (%)')}</label>
            <input type="number" step="0.1" min="0" value={interestRate || ''} onChange={(e) => setInterestRate(Number(e.target.value))} placeholder="14" className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E]" />
          </div>
          <div>
            <label className="block font-bold text-slate-600 mb-1">{pick('Monthly EMI', 'மாதாந்திர EMI')}</label>
            <input type="number" min="0" value={monthlyEmi || ''} onChange={(e) => setMonthlyEmi(Number(e.target.value))} placeholder="4500" className="w-full rounded-xl border border-slate-300 p-2.5 font-bold text-[#11424E]" />
          </div>
        </div>
        <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white" style={{ backgroundColor: '#E87A24' }}>
          <Plus size={16} /> {pick('Add Loan to Plan', 'கடனைப் பட்டியலில் சேர்')}
        </button>
      </form>

      {sortedDebts.length > 0 && (
        <div className="space-y-3">
          <div className="rounded-2xl p-4 bg-white border border-slate-200 shadow-sm">
            <p className="text-xs font-extrabold text-[#11424E] mb-2">
              {pick('Choose Your Payoff Order (Which loan to close #1?):', 'எந்தக் கடனை முதலில் அடைப்பது? (உங்கள் விருப்பத்தைத் தேர்ந்தெடுங்கள்):')}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setStrategy('avalanche')}
                className="p-2.5 rounded-xl font-bold border flex items-center justify-center gap-1.5 transition"
                style={{
                  backgroundColor: strategy === 'avalanche' ? '#11424E' : '#F8FAFC',
                  color: strategy === 'avalanche' ? '#FFFFFF' : '#11424E',
                  borderColor: '#11424E',
                }}
              >
                <Percent size={15} /> {pick('Avalanche (Highest Interest %)', 'அதிக வட்டி முதலில் (Avalanche)')}
              </button>
              <button
                type="button"
                onClick={() => setStrategy('snowball')}
                className="p-2.5 rounded-xl font-bold border flex items-center justify-center gap-1.5 transition"
                style={{
                  backgroundColor: strategy === 'snowball' ? '#E87A24' : '#F8FAFC',
                  color: strategy === 'snowball' ? '#FFFFFF' : '#11424E',
                  borderColor: '#E87A24',
                }}
              >
                <Flame size={15} /> {pick('Snowball (Smallest Balance)', 'சிறிய கடன் முதலில் (Snowball)')}
              </button>
            </div>
          </div>

          {sortedDebts.map((d, idx) => (
            <div key={d.id} className="rounded-2xl p-4 bg-white border-2 shadow-sm" style={{ borderColor: idx === 0 ? '#E87A24' : '#E2E8F0' }}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white mb-1" style={{ backgroundColor: idx === 0 ? '#E87A24' : '#11424E' }}>
                    {idx === 0 ? pick('🎯 PRIORITY #1 — CLOSE THIS FIRST', '🎯 முன்னுரிமை #1 — இதை முதலில் அடையுங்கள்') : `${pick('Priority', 'வரிசை')} #${idx + 1}`}
                  </span>
                  <h4 className="font-extrabold text-sm text-[#11424E]">{d.name} ({d.type})</h4>
                </div>
                <button type="button" onClick={() => handleDelete(d.id)} className="text-slate-400 hover:text-red-600 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-[#FBF5E6]">
                  <p className="text-slate-500">{pick('Remaining', 'மீதமுள்ள கடன்')}</p>
                  <p className="font-extrabold text-[#11424E]">{formatMoney(d.remaining, state.currency)}</p>
                </div>
                <div className="p-2 rounded-lg bg-[#FBF5E6]">
                  <p className="text-slate-500">{pick('Interest Rate', 'வட்டி விகிதம்')}</p>
                  <p className="font-extrabold text-red-600">{d.interestRate}%</p>
                </div>
                <div className="p-2 rounded-lg bg-[#FBF5E6]">
                  <p className="text-slate-500">{pick('Monthly EMI', 'மாத EMI')}</p>
                  <p className="font-extrabold text-[#11424E]">{formatMoney(d.monthlyEmi, state.currency)}</p>
                </div>
                <div className="p-2 rounded-lg bg-[#FBF5E6]">
                  <p className="text-slate-500">{pick('Months Left', 'மீத மாதங்கள்')}</p>
                  <p className="font-extrabold text-[#E87A24]">{d.monthsLeft ? `${d.monthsLeft} ${pick('mos', 'மாதம்')}` : '-'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
        {/* Smart Prepayment & Step-Up EMI Simulator */}
      <PrepaymentSimulator lang={lang} currency={state.currency} defaultLoan={totalRemainingDebt || 2000000} />
    </div>
  );
}

function PrepaymentSimulator({ lang, currency, defaultLoan }: { lang: Lang; currency: BudgetState['currency']; defaultLoan: number }) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const [principal, setPrincipal] = useState(defaultLoan);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(20);
  const [extraEmisPerYear, setExtraEmisPerYear] = useState(1);
  const [annualStepUp, setAnnualStepUp] = useState(10);

  const simulate = (extraEmis: number, stepUpPct: number) => {
    const r = rate / 100 / 12;
    const n = years * 12;
    if (principal <= 0 || r <= 0 || n <= 0) return { months: 0, interest: 0, emi: 0 };
    const baseEmi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    let bal = principal;
    let totalInt = 0;
    let months = 0;
    let curEmi = baseEmi;

    while (bal > 1 && months < 600) {
      months++;
      const interest = bal * r;
      totalInt += interest;
      let payment = curEmi + (months % 12 === 0 ? baseEmi * extraEmis : 0);
      if (payment > bal + interest) payment = bal + interest;
      bal = bal + interest - payment;
      if (months % 12 === 0 && stepUpPct > 0) {
        curEmi = curEmi * (1 + stepUpPct / 100);
      }
    }
    return { months, interest: Math.round(totalInt), emi: Math.round(baseEmi) };
  };

  const normal = simulate(0, 0);
  const withExtraEmi = simulate(extraEmisPerYear, 0);
  const withStepUp = simulate(0, annualStepUp);

  const fmtTenure = (m: number) => `${Math.floor(m / 12)} ${pick('Yrs', 'ஆண்டு')} ${m % 12} ${pick('Mos', 'மாதம்')}`;

  return (
    <div className="rounded-2xl p-5 bg-white border-2 shadow-sm space-y-4" style={{ borderColor: '#11424E' }}>
      <div>
        <h3 className="font-extrabold text-base text-[#11424E]">
          {pick('🚀 Loan Prepayment & Step-Up EMI Simulator', '🚀 கடனை சீக்கிரம் முடிக்கும் சூப்பர் கால்குலேட்டர்')}
        </h3>
        <p className="text-xs text-slate-600 mt-0.5">
          {pick('See how 1 extra EMI/year or 10% annual EMI increase saves years & lakhs in interest!', 'வருடத்திற்கு 1 கூடுதல் EMI அல்லது 10% EMI உயர்வு எவ்வளவு வட்டியையும் ஆண்டுகளையும் மிச்சப்படுத்தும் எனப் பாருங்கள்!')}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
        <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
          <label className="block font-bold text-slate-600">{pick('Loan Balance', 'கடன் தொகை')}</label>
          <input type="number" value={principal || ''} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded bg-white border font-extrabold text-[#11424E]" />
        </div>
        <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
          <label className="block font-bold text-slate-600">{pick('Interest %', 'வட்டி %')}</label>
          <input type="number" step="0.1" value={rate || ''} onChange={(e) => setRate(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded bg-white border font-extrabold text-[#11424E]" />
        </div>
        <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
          <label className="block font-bold text-slate-600">{pick('Tenure (Yrs)', 'காலம் (ஆண்டு)')}</label>
          <input type="number" value={years || ''} onChange={(e) => setYears(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded bg-white border font-extrabold text-[#11424E]" />
        </div>
        <div className="p-2.5 rounded-xl bg-[#FBF5E6]">
          <label className="block font-bold text-slate-600">{pick('Extra EMI/Yr', 'கூடுதல் EMI/வருடம்')}</label>
          <input type="number" min="0" max="6" value={extraEmisPerYear} onChange={(e) => setExtraEmisPerYear(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded bg-white border font-extrabold text-[#E87A24]" />
        </div>
        <div className="p-2.5 rounded-xl bg-[#FBF5E6] col-span-2 sm:col-span-1">
          <label className="block font-bold text-slate-600">{pick('Step-Up %/Yr', 'ஆண்டு EMI உயர்வு %')}</label>
          <input type="number" min="0" max="25" value={annualStepUp} onChange={(e) => setAnnualStepUp(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded bg-white border font-extrabold text-[#E87A24]" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
          <p className="font-bold text-slate-600">{pick('1. Normal Schedule', '1. சாதாரண முறை')}</p>
          <p className="text-sm font-extrabold text-[#11424E] mt-1">{fmtTenure(normal.months)}</p>
          <p className="text-slate-600 mt-1">{pick('Total Interest:', 'மொத்த வட்டி:')} <span className="font-bold text-red-600">{formatMoney(normal.interest, currency)}</span></p>
        </div>

        <div className="p-3.5 rounded-xl text-white" style={{ backgroundColor: '#11424E' }}>
          <p className="font-bold" style={{ color: '#99F6E4' }}>{pick(`2. +${extraEmisPerYear} Extra EMI / Year`, `2. வருடம் +${extraEmisPerYear} கூடுதல் EMI`)}</p>
          <p className="text-sm font-extrabold mt-1">{fmtTenure(withExtraEmi.months)}</p>
          <p className="mt-1" style={{ color: '#CCFBF1' }}>{pick('Interest Saved:', 'மிச்சமாகும் வட்டி:')} <span className="font-extrabold" style={{ color: '#E87A24' }}>{formatMoney(Math.max(0, normal.interest - withExtraEmi.interest), currency)}</span></p>
        </div>

        <div className="p-3.5 rounded-xl text-white" style={{ backgroundColor: '#E87A24' }}>
          <p className="font-bold" style={{ color: '#FFEDD5' }}>{pick(`3. +${annualStepUp}% Step-Up EMI / Yr`, `3. ஆண்டு +${annualStepUp}% EMI உயர்வு`)}</p>
          <p className="text-sm font-extrabold mt-1">{fmtTenure(withStepUp.months)}</p>
          <p className="mt-1" style={{ color: '#FFF7ED' }}>{pick('Interest Saved:', 'மிச்சமாகும் வட்டி:')} <span className="font-extrabold text-white">{formatMoney(Math.max(0, normal.interest - withStepUp.interest), currency)}</span></p>
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        {pick(
          'Note: Floating-rate home loans generally have zero prepayment penalty (as per RBI rules). Check lender terms for personal/business loans.',
          'குறிப்பு: மிதவை வட்டி (Floating Rate) வீட்டுக் கடன்களுக்கு முன் கூட்டியே பணம் செலுத்த அபராதம் இல்லை. தனிநபர் கடன்களுக்கு வங்கி விதிகளைச் சரிபார்க்கவும்.'
        )}
      </p>
    </div>
  );
}

