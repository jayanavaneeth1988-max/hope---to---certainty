import { AlertTriangle, Trophy, Share2, ShieldAlert } from 'lucide-react';
import { formatMoney } from './ui';
import { BudgetState, Lang, defaultInvestments } from './types';

interface Props {
  lang: Lang;
  state: BudgetState;
}

export default function MoneyLeakAndHealth({ lang, state }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const invList = state.investments?.length ? state.investments : defaultInvestments();

  const essPlan = state.essentials.reduce((s, i) => s + i.planned, 0);
  const essAct = state.essentials.reduce((s, i) => s + i.actual, 0);
  const lifePlan = state.lifestyle.reduce((s, i) => s + i.planned, 0);
  const lifeAct = state.lifestyle.reduce((s, i) => s + i.actual, 0);
  const invPlan = invList.reduce((s, i) => s + i.planned, 0);
  const sinkPlan = state.sinkingFunds.reduce((s, f) => s + (f.month > 0 ? f.total / f.month : 0), 0);

  // 1. Money Leak Detector (15% Wants Rule & 15-Yr 12% Future Loss)
  const maxWantsAllowed = state.salary * 0.15;
  const wantsUsed = Math.max(lifePlan, lifeAct);
  const monthlyLeak = Math.max(0, wantsUsed - maxWantsAllowed);
  const futureLoss15Yr = monthlyLeak * ((Math.pow(1 + 0.01, 180) - 1) / 0.01) * 1.01;

  // 2. 5-Criteria 100-Point Family Money Health Score (Sheet 8)
  const emgTarget6Mo = essPlan * 6;
  const s1 = emgTarget6Mo > 0 ? Math.min(30, Math.round((state.emergencySaved / emgTarget6Mo) * 30)) : 0;
  const totalSaveRatio = state.salary > 0 ? (invPlan + sinkPlan + state.emergencyMonthly) / state.salary : 0;
  const s2 = Math.min(25, Math.round((totalSaveRatio / 0.2) * 25));
  const essRatio = state.salary > 0 ? Math.max(essPlan, essAct) / state.salary : 1;
  const s3 = state.salary > 0 ? (essRatio <= 0.5 ? 15 : essRatio <= 0.65 ? 8 : 0) : 0;
  const emiItem = state.essentials.find((i) => i.label.toLowerCase().includes('emi'));
  const emiRatio = state.salary > 0 && emiItem ? emiItem.planned / state.salary : 0;
  const s4 = state.salary > 0 ? (emiRatio <= 0.2 ? 15 : 5) : 0;
  const dailyDone = Object.values(state.dailyChecks || {}).filter(Boolean).length;
  const s5 = Math.min(15, Math.round((dailyDone / 8) * 15));
  const totalScore = s1 + s2 + s3 + s4 + s5;

  const shareText = `🏆 HOPE TO CERTAINTY — Family Money Health Score: ${totalScore}/100! Try the 30-Second Daily Money Habit App: https://vercel.app`;

  return (
    <div className="space-y-5 mt-5">
      {/* Money Leak Detector */}
      <div className="rounded-2xl p-5 bg-white border-2 shadow-sm" style={{ borderColor: monthlyLeak > 0 ? '#DC2626' : '#047857' }}>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={20} style={{ color: monthlyLeak > 0 ? '#DC2626' : '#047857' }} />
          <h3 className="font-extrabold text-base" style={{ color: '#11424E' }}>
            {pick('🚨 Money Leak Detector (15% Wants Rule)', '🚨 பணக் கசிவு கண்டுபிடிப்பான் (Money Leak Detector)')}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl p-3 bg-[#FBF5E6]">
            <p className="text-slate-600">{pick('Max Wants Allowed (15%)', 'அனுமதிக்கப்பட்ட விருப்பச் செலவு (15%)')}</p>
            <p className="text-lg font-extrabold text-[#11424E] mt-1">{formatMoney(maxWantsAllowed, state.currency)}</p>
          </div>
          <div className="rounded-xl p-3 bg-red-50">
            <p className="text-slate-600">{pick('Monthly Money Leak', 'இந்த மாதப் பணக் கசிவு')}</p>
            <p className="text-lg font-extrabold text-red-600 mt-1">{formatMoney(monthlyLeak, state.currency)}</p>
          </div>
          <div className="rounded-xl p-3 bg-[#11424E] text-white">
            <p className="text-teal-200">{pick('15-Yr Wealth Lost (@12%)', '15 ஆண்டுகளில் இழக்கும் செல்வம் (@12%)')}</p>
            <p className="text-lg font-extrabold text-[#E87A24] mt-1">{formatMoney(futureLoss15Yr, state.currency)}</p>
          </div>
        </div>
      </div>

      {/* 5-Criteria 100-Point Health Score + Share */}
      <div className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={20} style={{ color: '#E87A24' }} />
            <h3 className="font-extrabold text-base" style={{ color: '#11424E' }}>
              {pick('🏆 Family Money Health Score', '🏆 குடும்பப் பண ஆரோக்கிய மதிப்பெண்')}
            </h3>
          </div>
          <span className="rounded-full px-3 py-1 text-sm font-extrabold bg-[#11424E] text-white">
            {totalScore} / 100
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs mb-4">
          <div className="p-2.5 rounded-lg bg-[#FBF5E6] text-center">
            <p className="text-slate-600">{pick('Emergency (30)', 'அவசர நிதி (30)')}</p>
            <p className="font-extrabold text-[#11424E] text-base">{s1}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FBF5E6] text-center">
            <p className="text-slate-600">{pick('Savings 20% (25)', 'சேமிப்பு 20% (25)')}</p>
            <p className="font-extrabold text-[#11424E] text-base">{s2}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FBF5E6] text-center">
            <p className="text-slate-600">{pick('Needs ≤50% (15)', 'அவசியம் ≤50% (15)')}</p>
            <p className="font-extrabold text-[#11424E] text-base">{s3}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FBF5E6] text-center">
            <p className="text-slate-600">{pick('EMI ≤20% (15)', 'EMI ≤20% (15)')}</p>
            <p className="font-extrabold text-[#11424E] text-base">{s4}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FBF5E6] text-center col-span-2 sm:col-span-1">
            <p className="text-slate-600">{pick('30-Sec Habit (15)', 'தினசரி பழக்கம் (15)')}</p>
            <p className="font-extrabold text-[#11424E] text-base">{s5}</p>
          </div>
        </div>
        <a
          href={`https://wa.me{encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#E87A24] px-4 py-2 text-xs font-bold text-white hover:bg-[#d16817] transition"
        >
          <Share2 size={15} />
          {pick('Share Score on WhatsApp (No ₹ details)', 'ரூபாய் விவரமின்றி WhatsApp-இல் பகிரவும்')}
        </a>
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl p-4 bg-slate-100 border border-slate-200 text-[11px] text-slate-600 space-y-1">
        <p className="font-bold text-slate-800 flex items-center gap-1.5">
          <ShieldAlert size={14} className="text-[#E87A24]" />
          {pick('⚠️ Important Disclaimer', '⚠️ முக்கிய அறிவிப்பு (Disclaimer)')}
        </p>
        <p>
          {pick(
            'Educational & self-planning tool only. Not SEBI-registered investment, tax, or legal advice. 7%, 12% returns are assumptions only. Do not enter passwords, OTPs, or bank account numbers.',
            'இது கல்வி மற்றும் சுய திட்டமிடலுக்கான கருவி மட்டுமே; SEBI பதிவு செய்த முதலீட்டு ஆலோசனை அல்ல. 7%, 12% போன்ற விகிதங்கள் அனுமானங்களே. கடவுச்சொல், OTP, வங்கி கணக்கு எண்களை இதில் பதியாதீர்கள்.'
          )}
        </p>
      </div>
    </div>
  );
}
