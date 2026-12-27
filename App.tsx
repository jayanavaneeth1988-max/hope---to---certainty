import { useState, useEffect } from 'react';
import { LayoutDashboard, Wallet, PiggyBank, Shield, Sparkles, CalendarCheck, Languages, RotateCcw, CloudUpload, CloudOff, Cloud, BookOpen } from 'lucide-react';
import Guide from '@/components/Guide';
import { Card } from '@/components/ui';
import Step1MonthlyBudget from '@/components/Step1MonthlyBudget';
import Step2SinkingFunds from '@/components/Step2SinkingFunds';
import Step3EmergencyFund from '@/components/Step3EmergencyFund';
import Step4DreamPlanner from '@/components/Step4DreamPlanner';
import Dashboard from '@/components/Dashboard';
import Challenge from '@/components/Challenge';
import { useBudgetState } from '@/lib/useBudgetState';
import { makeT, challengeData } from '@/lib/i18n';
import { CURRENCIES, CurrencyCode, Lang, roundStoredAmounts } from '@/lib/types';

type Tab = 'dashboard' | 'guide' | 'step1' | 'step2' | 'step3' | 'step4' | 'challenge';

const steps: { id: Tab; num: string; icon: typeof Wallet }[] = [
  { id: 'dashboard', num: '', icon: LayoutDashboard },
  { id: 'guide', num: '', icon: BookOpen },
  { id: 'step1', num: '1', icon: Wallet },
  { id: 'step2', num: '2', icon: PiggyBank },
  { id: 'step3', num: '3', icon: Shield },
  { id: 'step4', num: '4', icon: Sparkles },
  { id: 'challenge', num: '', icon: CalendarCheck },
];

export default function App() {
  const { state, update, reset, loading, saveStatus } = useBudgetState();
  const [lang, setLang] = useState<Lang>('en');
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('htc-lang');
    if (saved === 'ta' || saved === 'en') setLang(saved);
    if (!localStorage.getItem('htc-guide-seen')) setShowGuideModal(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('htc-lang', lang);
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  const t = makeT(lang);

  const stepLabels: Record<Tab, string> = {
    dashboard: t('dashboard'),
    guide: t('guide'),
    step1: t('step1'),
    step2: t('step2'),
    step3: t('step3'),
    step4: t('step4'),
    challenge: t('challenge'),
  };

  const SaveIcon = saveStatus === 'saved' ? Cloud : saveStatus === 'error' ? CloudOff : CloudUpload;

  const stepProps = { lang, t, state, update };

  const closeGuide = () => {
    localStorage.setItem('htc-guide-seen', '1');
    setShowGuideModal(false);
  };

  const goStep1 = () => {
    closeGuide();
    setTab('step1');
  };

  return (
    <div className="min-h-screen bg-teal-50" lang={lang}>
      <header className="sticky top-0 z-30 bg-teal-700 text-white shadow-lifted">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-extrabold tracking-tight truncate" lang={lang}>
              {t('appName')}
            </h1>
            <p className="text-[11px] sm:text-xs text-teal-100 truncate">{t('tagline')}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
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
              className="flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/20 px-3 py-1.5 text-xs font-bold hover:bg-white/15 transition"
            >
              <Languages size={14} />
              <span lang={lang === 'en' ? 'ta' : 'en'}>{t('language')}</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="sticky top-[57px] sm:top-[65px] z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-2 flex overflow-x-auto no-scrollbar">
          {steps.map(({ id, num, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 sm:px-4 py-3 text-xs sm:text-sm font-semibold transition ${
                tab === id ? 'text-teal-700' : 'text-slate-400 hover:text-teal-600'
              }`}
            >
              <span className="relative">
                <Icon size={16} />
                {num && (
                  <span className="absolute -top-1.5 -right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-ember-400 text-[9px] font-bold text-white">
                    {num}
                  </span>
                )}
              </span>
              <span className="hidden md:inline">{stepLabels[id]}</span>
              {tab === id && (
                <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-ember-400" />
              )}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-6 pb-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
          </div>
        ) : (
          <>
            {tab === 'dashboard' && <Dashboard t={t} state={state} lang={lang} />}
            {tab === 'guide' && (
              <Card className="animate-fade-up">
                <Guide lang={lang} onNavigate={setTab} />
              </Card>
 )}
            {tab === 'step1' && <Step1MonthlyBudget {...stepProps} />}
            {tab === 'step2' && <Step2SinkingFunds {...stepProps} />}
            {tab === 'step3' && <Step3EmergencyFund {...stepProps} />}
            {tab === 'step4' && <Step4DreamPlanner {...stepProps} />}
            {tab === 'challenge' && <Challenge {...stepProps} />}
          </>
        )}
      </main>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-teal-900/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-5 sm:p-6 shadow-lifted animate-pop">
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
