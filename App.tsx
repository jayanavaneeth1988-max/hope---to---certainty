import { useState, useEffect } from 'react';
import { LayoutDashboard, Wallet, PiggyBank, Shield, Sparkles, Landmark, CalendarCheck, Languages, RotateCcw, CloudUpload, CloudOff, Cloud, HelpCircle } from 'lucide-react';
import Guide from './Guide';
import Step1MonthlyBudget from './Step1MonthlyBudget';
import Step2SinkingFunds from './Step2SinkingFunds';
import Step3EmergencyFund from './Step3EmergencyFund';
import Step4DreamPlanner from './Step4DreamPlanner';
import DebtPlanner from './DebtPlanner';
import Dashboard from './Dashboard';
import Challenge from './Challenge';
import { useBudgetState } from './useBudgetState';
import { makeT } from './i18n';
import { CURRENCIES, CurrencyCode, Lang, roundStoredAmounts } from './types';

type Tab = 'dashboard' | 'step1' | 'step2' | 'step3' | 'step4' | 'debt' | 'challenge';

const steps: { id: Tab; num: string; icon: typeof Wallet }[] = [
  { id: 'dashboard', num: '', icon: LayoutDashboard },
  { id: 'step1', num: '1', icon: Wallet },
  { id: 'step2', num: '2', icon: PiggyBank },
  { id: 'step3', num: '3', icon: Shield },
  { id: 'step4', num: '4', icon: Sparkles },
  { id: 'debt', num: '', icon: Landmark },
  { id: 'challenge', num: '', icon: CalendarCheck },
];

export default function App() {
  const { state, update, reset, loading, saveStatus } = useBudgetState();
  const [lang, setLang] = useState<Lang>('en');
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showGuideModal, setShowGuideModal] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('htc-lang');
    if (saved === 'ta' || saved === 'en') setLang(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('htc-lang', lang);
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  const t = makeT(lang);

  const stepLabels: Record<Tab, string> = {
    dashboard: t('dashboard'),
    step1: t('step1'),
    step2: t('step2'),
    step3: t('step3'),
    step4: t('step4'),
    debt: lang === 'ta' ? 'கடன் திட்டம்' : 'Debt Plan',
    challenge: t('challenge'),
  };

  const SaveIcon = saveStatus === 'saved' ? Cloud : saveStatus === 'error' ? CloudOff : CloudUpload;
  const stepProps = { lang, t, state, update };

  const closeGuide = () => {
    setShowGuideModal(false);
    setTab('dashboard');
  };

  const goStep1 = () => {
    setShowGuideModal(false);
    setTab('step1');
  };

  return (
    <div className="min-h-screen bg-[#FBF5E6]" lang={lang}>
      <header className="sticky top-0 z-30 bg-[#11424E] text-white shadow-lifted">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-extrabold tracking-tight truncate" lang={lang}>
              {t('appName')}
            </h1>
            <p className="text-[11px] sm:text-xs text-teal-100 truncate">{t('tagline')}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              aria-label={t('guide')}
              title={t('guide')}
              className="rounded-lg bg-white/10 border border-white/20 p-1.5 text-white hover:bg-white/20 transition"
            >
              <HelpCircle size={16} />
            </button>
            <select
              aria-label={t('currency')}
              value={state.currency}
              onChange={(e) =>
                update((prev) => ({
                  ...roundStoredAmounts(prev),
                  currency: e.target.value as CurrencyCode,
                }))
              }
              className="rounded-lg bg-white/10 border border-white/20 px-2 py-1.5 text-xs font-semibold outline-none cursor-pointer hover:bg-white/15 transition"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="text-slate-800">
                  {c.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="flex items-center gap-1.5 rounded-lg bg-[#E87A24] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#d16817] transition shadow-sm"
            >
              <Languages size={14} />
              <span lang={lang === 'en' ? 'ta' : 'en'}>{t('language')}</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="sticky top-[57px] sm:top-[65px] z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-2 flex overflow-x-auto no-scrollbar">
          {steps.map(({ id, num, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold transition ${
                tab === id ? 'text-[#11424E]' : 'text-slate-400 hover:text-[#11424E]'
              }`}
            >
              <span className="relative">
                <Icon size={16} />
                {num && (
                  <span className="absolute -top-1.5 -right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#E87A24] text-[9px] font-bold text-white">
                    {num}
                  </span>
                )}
              </span>
              <span className="hidden md:inline">{stepLabels[id]}</span>
              {tab === id && (
                <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#E87A24]" />
              )}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-6 pb-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#11424E] border-t-transparent" />
          </div>
        ) : (
          <>
            {tab === 'dashboard' && <Dashboard t={t} state={state} lang={lang} update={update} />}
            {tab === 'step1' && <Step1MonthlyBudget {...stepProps} />}
            {tab === 'step2' && <Step2SinkingFunds {...stepProps} />}
            {tab === 'step3' && <Step3EmergencyFund {...stepProps} />}
            {tab === 'step4' && <Step4DreamPlanner {...stepProps} />}
            {tab === 'debt' && <DebtPlanner {...stepProps} />}
            {tab === 'challenge' && <Challenge {...stepProps} />}
          </>
        )}
      </main>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11424E]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-[#E87A24] bg-[#FBF5E6] p-5 sm:p-6 shadow-lifted animate-pop">
            <Guide lang={lang} onNavigate={goStep1} isModal onClose={closeGuide} />
          </div>
        </div>
      )}

      <footer className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-2 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-slate-400">
            <SaveIcon size={13} className={saveStatus === 'error' ? 'text-hope-red' : saveStatus === 'saved' ? 'text-hope-green' : 'text-slate-300'} />
            {saveStatus === 'saving' ? t('saving') : saveStatus === 'saved' ? t('saved') : saveStatus === 'error' ? t('saveFailed') : ''}
          </span>
          <button
            type="button"
            onClick={() => {
              if (confirm(t('resetConfirm'))) reset();
            }}
            className="flex items-center gap-1 text-slate-400 hover:text-hope-red transition"
          >
            <RotateCcw size={13} /> {t('reset')}
          </button>
        </div>
      </footer>
    </div>
  );
}
