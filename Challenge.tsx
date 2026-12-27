import { CalendarCheck } from 'lucide-react';
import { Card, ProgressBar } from './ui';
import { challengeData, makeT, StringKey } from '@/lib/i18n';
import { BudgetState, Lang } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Challenge({ lang, t, state, update }: Props) {
  const done = Object.values(state.checklist).filter(Boolean).length;
  const total = challengeData.reduce((s, w) => s + w.items.length, 0);

  return (
    <div className="space-y-5 animate-fade-up">
      <Card className="bg-ember-400 text-white border-0">
        <div className="flex items-center gap-2 mb-2">
          <CalendarCheck size={20} />
          <h3 className="font-bold">{t('challenge')}</h3>
        </div>
        <p className="text-sm text-ember-50">{t('challengeIntro')}</p>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-medium">
              {done} / {total} {t('challengeDone')}
            </span>
            <span className="font-bold">{Math.round((done / total) * 100)}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        </div>
      </Card>

      {challengeData.map((week, wi) => {
        const weekDone = week.items.filter((i) => state.checklist[i.id]).length;
        return (
          <Card key={wi}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-teal-700" lang={lang}>
                {week.week[lang]}
              </h4>
              <span
                className={`text-xs font-bold rounded-full px-2.5 py-1 ${
                  weekDone === week.items.length ? 'bg-hope-green text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {weekDone}/{week.items.length}
              </span>
            </div>
            <ProgressBar value={weekDone} max={week.items.length} tone={weekDone === week.items.length ? 'green' : 'teal'} />
            <ul className="mt-3 space-y-1">
              {week.items.map((item) => {
                const checked = !!state.checklist[item.id];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        update((prev) => ({
                          ...prev,
                          checklist: { ...prev.checklist, [item.id]: !checked },
                        }))
                      }
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        checked ? 'bg-hope-green/5 text-slate-400' : 'hover:bg-teal-50 text-slate-700'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                          checked ? 'bg-hope-green border-hope-green' : 'border-slate-300'
                        }`}
                      >
                        {checked && (
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" className="animate-pop">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        )}
                      </span>
                      <span lang={lang} className={checked ? 'line-through' : ''}>
                        {lang === 'ta' ? item.ta : item.en}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
        );
      })}
    </div>
  );
}
