import { Shield, HeartPulse, Calendar } from 'lucide-react';
import { Card, MoneyInput, formatMoney, ProgressBar } from './ui';
import { StringKey } from './i18n';
import { BudgetState, Lang } from './types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Step3EmergencyFund({ lang, t, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);

  const essentialMonthly = state.essentials.reduce((s, i) => s + i.planned, 0);
  const minTarget = essentialMonthly * 6;
  const idealTarget = essentialMonthly * 12;

  const saved = state.emergencySaved;
  const monthly = state.emergencyMonthly;

  const monthsCovered = essentialMonthly > 0 ? saved / essentialMonthly : 0;

  const remMin = Math.max(0, minTarget - saved);
  const remIdeal = Math.max(0, idealTarget - saved);

  const monthsToMin = remMin === 0 ? 0 : monthly > 0 ? Math.ceil(remMin / monthly) : null;
  const monthsToIdeal = remIdeal === 0 ? 0 : monthly > 0 ? Math.ceil(remIdeal / monthly) : null;

  return (
    <div className="space-y-5 animate-fade-up">
      {/* தலைப்பு மற்றும் அடிப்படை அவசியச் செலவு */}
      <Card className="bg-[#11424E] text-white border-2 border-[#E87A24]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E87A24] text-white">
            <Shield size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#FBF5E6]">{t('step3')}</h2>
            <p className="text-xs text-teal-200">
              {pick(
                'Family Safety Shield: Protect against job loss or medical emergencies',
                'குடும்பப் பாதுகாப்புக் கவசம்: வருமானம் நின்றாலும் 6-12 மாதம் கடனின்றி வாழ உதவும் நிதி'
              )}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/10 p-3 flex items-center justify-between">
          <span className="text-xs sm:text-sm text-teal-100">{t('essentialFromStep1')}</span>
          <span className="text-base sm:text-lg font-extrabold text-white tabular-nums">
            {formatMoney(essentialMonthly, state.currency)}
          </span>
        </div>
      </Card>

      {/* 6 மாதம் & 12 மாதம் இலக்குப் பெட்டிகள் */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Card className="bg-white border border-slate-200">
          <p className="text-xs font-bold uppercase tracking-wide text-[#11424E]">{t('minTarget')}</p>
          <p className="text-2xl font-extrabold text-[#11424E] mt-1 tabular-nums">
            {formatMoney(minTarget, state.currency)}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {pick('6 months × Essential Expenses', '6 மாதங்கள் × அவசியச் செலவு')}
          </p>
        </Card>

        <Card className="bg-[#FBF5E6] border border-[#E87A24]/40">
          <p className="text-xs font-bold uppercase tracking-wide text-[#E87A24]">{t('idealTarget')}</p>
          <p className="text-2xl font-extrabold text-[#11424E] mt-1 tabular-nums">
            {formatMoney(idealTarget, state.currency)}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {pick('12 months × Essential Expenses', '12 மாதங்கள் × அவசியச் செலவு')}
          </p>
        </Card>
      </div>

      {/* உள்ளீட்டுப் பெட்டிகள் (Already Saved & Monthly Contribution) */}
      <Card className="bg-white border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#11424E] mb-1.5">{t('alreadySaved')}</label>
            <MoneyInput
              value={state.emergencySaved}
              currency={state.currency}
              label={t('alreadySaved')}
              onChange={(v) => update((prev) => ({ ...prev, emergencySaved: v }))}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#11424E] mb-1.5">{t('monthlyContribution')}</label>
            <MoneyInput
              value={state.emergencyMonthly}
              currency={state.currency}
              label={t('monthlyContribution')}
              onChange={(v) => update((prev) => ({ ...prev, emergencyMonthly: v }))}
            />
          </div>
        </div>

        {/* முன்னேற்றப் பட்டை (Progress Bar) */}
        <div className="pt-2">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-[#11424E]">{t('emergencyProgress')}</span>
            <span className="text-[#E87A24] tabular-nums">
              {minTarget > 0 ? `${Math.min(100, Math.round((saved / minTarget) * 100))}%` : '0%'} ({t('minTarget')})
            </span>
          </div>
          <ProgressBar value={saved} max={minTarget || 1} tone="teal" />
        </div>
      </Card>

      {/* தாங்கும் மாதங்கள் & இலக்கு அடையும் காலம் (Excel தாள் 4 கணக்கீடு) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="bg-[#11424E] text-white border-0 text-center">
          <HeartPulse size={20} className="mx-auto text-[#E87A24] mb-1" />
          <p className="text-xs text-teal-200">{pick('Months Covered Now', 'இப்போது தாங்கும் மாதங்கள்')}</p>
          <p className="text-2xl font-extrabold mt-1 tabular-nums">
            {monthsCovered.toFixed(1)} {t('months')}
          </p>
        </Card>

        <Card className="bg-white border border-slate-200 text-center">
          <Calendar size={20} className="mx-auto text-[#11424E] mb-1" />
          <p className="text-xs text-slate-500">{t('monthsToMin')}</p>
          <p className="text-xl font-extrabold text-[#11424E] mt-1 tabular-nums">
            {monthsToMin === 0 ? t('reached') : monthsToMin === null ? t('na') : `${monthsToMin} ${t('months')}`}
          </p>
        </Card>

        <Card className="bg-white border border-slate-200 text-center">
          <Calendar size={20} className="mx-auto text-[#E87A24] mb-1" />
          <p className="text-xs text-slate-500">{t('monthsToIdeal')}</p>
          <p className="text-xl font-extrabold text-[#E87A24] mt-1 tabular-nums">
            {monthsToIdeal === 0 ? t('reached') : monthsToIdeal === null ? t('na') : `${monthsToIdeal} ${t('months')}`}
          </p>
        </Card>
      </div>
    </div>
  );
}

