import { Sparkles, Plus } from 'lucide-react';
import { Card, MoneyInput, TextInput, formatMoney, DeleteButton } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { BudgetState, Lang, makeId } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Step4DreamPlanner({ t, state, update }: Props) {
  return (
    <div className="space-y-5 animate-fade-up">
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ember-400 text-white">
            <Sparkles size={18} />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-teal-700">{t('step4')}</h3>
        </div>
        <p className="text-sm text-slate-500">{t('dreamIntro')}</p>
      </Card>

      <Card>
        <div className="hidden sm:grid grid-cols-[1fr_130px_110px_36px] gap-2 px-1 py-1.5 rounded-lg bg-ember-400 text-white text-[11px] font-semibold">
          <span>{t('dreamName')}</span>
          <span className="text-right">{t('targetPrice')}</span>
          <span className="text-right">{t('timelineMonths')}</span>
          <span />
        </div>

        <div className="space-y-3 mt-2 sm:mt-0">
          {state.dreams.map((dream) => {
            const downPayment = dream.price * 0.2;
            const remaining = dream.price - downPayment;
            const monthlyNeed = dream.months > 0 ? remaining / dream.months : 0;
            return (
              <div key={dream.id} className="rounded-xl border border-slate-100 p-3 sm:border-0 sm:p-0">
                <div className="grid grid-cols-[1fr_36px] sm:grid-cols-[1fr_130px_110px_36px] gap-2 items-center">
                  <TextInput
                    value={dream.label}
                    label={`Dream ${dream.id}`}
                    placeholder={t('dreamName')}
                    onChange={(v) =>
                      update((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((d) => (d.id === dream.id ? { ...d, label: v } : d)),
                      }))
                    }
                  />
                  <div className="hidden sm:block">
                    <MoneyInput
                      value={dream.price}
                      currency={state.currency}
                      label="price"
                      compact
                      onChange={(v) =>
                        update((prev) => ({
                          ...prev,
                          dreams: prev.dreams.map((d) => (d.id === dream.id ? { ...d, price: v } : d)),
                        }))
                      }
                    />
                  </div>
                  <div className="hidden sm:block">
                    <MoneyInput
                      value={dream.months}
                      currency={state.currency}
                      label="months"
                      compact
                      onChange={(v) =>
                        update((prev) => ({
                          ...prev,
                          dreams: prev.dreams.map((d) => (d.id === dream.id ? { ...d, months: v } : d)),
                        }))
                      }
                    />
                  </div>
                  <div className="flex sm:justify-start justify-end">
                    <DeleteButton
                      label={t('delete')}
                      onClick={() =>
                        update((prev) => ({ ...prev, dreams: prev.dreams.filter((d) => d.id !== dream.id) }))
                      }
                    />
                  </div>
                </div>

                <div className="sm:hidden mt-2 grid grid-cols-2 gap-2">
                  <MoneyInput
                    value={dream.price}
                    currency={state.currency}
                    label="price"
                    compact
                    onChange={(v) =>
                      update((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((d) => (d.id === dream.id ? { ...d, price: v } : d)),
                      }))
                    }
                  />
                  <MoneyInput
                    value={dream.months}
                    currency={state.currency}
                    label="months"
                    compact
                    onChange={(v) =>
                      update((prev) => ({
                        ...prev,
                        dreams: prev.dreams.map((d) => (d.id === dream.id ? { ...d, months: v } : d)),
                      }))
                    }
                  />
                </div>

                {dream.price > 0 && (
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-teal-50 px-3 py-2">
                      <p className="text-[11px] uppercase text-teal-600 font-semibold">{t('downPayment20')}</p>
                      <p className="font-bold text-teal-700 tabular-nums text-sm">{formatMoney(downPayment, state.currency)}</p>
                    </div>
                    <div className="rounded-lg bg-ember-50 px-3 py-2">
                      <p className="text-[11px] uppercase text-ember-600 font-semibold">{t('monthlySavingNeeded')}</p>
                      <p className="font-bold text-ember-400 tabular-nums text-sm">{formatMoney(monthlyNeed, state.currency)}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            update((prev) => ({
              ...prev,
              dreams: [...prev.dreams, { id: makeId(), label: '', price: 0, months: 0 }],
            }))
          }
          className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600 transition mt-3 px-1"
        >
          <Plus size={15} /> {t('addDream')}
        </button>
      </Card>
    </div>
  );
}
