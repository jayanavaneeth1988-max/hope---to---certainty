import { PiggyBank, Plus, Info } from 'lucide-react';
import { Card, MoneyInput, TextInput, formatMoney, DeleteButton } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { BudgetState, Lang, makeId } from '@/lib/types';

interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Step2SinkingFunds({ t, state, update }: Props) {
  const totalPerMonth = state.sinkingFunds.reduce(
    (s, f) => s + (f.total > 0 && f.month > 0 ? f.total / f.month : 0),
    0
  );

  return (
    <div className="space-y-5 animate-fade-up">
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white">
            <PiggyBank size={18} />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-teal-700">{t('step2')}</h3>
        </div>
        <p className="text-sm text-slate-500">{t('sinkingIntro')}</p>
      </Card>

      <Card>
        <div className="hidden sm:grid grid-cols-[1fr_130px_110px_36px] gap-2 px-1 py-1.5 rounded-lg bg-teal-700 text-white text-[11px] font-semibold">
          <span>{t('category')}</span>
          <span className="text-right">{t('annualCost')}</span>
          <span className="text-right">{t('perMonth')}</span>
          <span />
        </div>

        <div className="space-y-2 mt-2 sm:mt-0">
          {state.sinkingFunds.map((fund) => {
            const perMonth = fund.total > 0 && fund.month > 0 ? fund.total / fund.month : 0;
            return (
              <div key={fund.id}>
                <div className="grid grid-cols-[1fr_36px] sm:grid-cols-[1fr_130px_110px_36px] gap-2 items-center">
                  <TextInput
                    value={fund.label}
                    label={`Fund name ${fund.id}`}
                    placeholder="School fees"
                    onChange={(v) =>
                      update((prev) => ({
                        ...prev,
                        sinkingFunds: prev.sinkingFunds.map((f) =>
                          f.id === fund.id ? { ...f, label: v } : f
                        ),
                      }))
                    }
                  />
                  <div className="sm:hidden flex items-center gap-2">
                    <MoneyInput
                      value={fund.total}
                      currency={state.currency}
                      label="annual"
                      compact
                      onChange={(v) =>
                        update((prev) => ({
                          ...prev,
                          sinkingFunds: prev.sinkingFunds.map((f) =>
                            f.id === fund.id ? { ...f, total: v } : f
                          ),
                        }))
                      }
                    />
                    <MoneyInput
                      value={fund.month}
                      currency={state.currency}
                      label="months"
                      compact
                      onChange={(v) =>
                        update((prev) => ({
                          ...prev,
                          sinkingFunds: prev.sinkingFunds.map((f) =>
                            f.id === fund.id ? { ...f, month: v } : f
                          ),
                        }))
                      }
                    />
                    <DeleteButton label={t('delete')} onClick={() =>
                      update((prev) => ({
                        ...prev,
                        sinkingFunds: prev.sinkingFunds.filter((f) => f.id !== fund.id),
                      }))
                    }
                    />
                  </div>
                  <div className="hidden sm:block">
                    <MoneyInput
                      value={fund.total}
                      currency={state.currency}
                      label="annual"
                      compact
                      onChange={(v) =>
                        update((prev) => ({
                          ...prev,
                          sinkingFunds: prev.sinkingFunds.map((f) =>
                            f.id === fund.id ? { ...f, total: v } : f
                          ),
                        }))
                      }
                    />
                  </div>
                  <div className="hidden sm:flex items-center justify-end text-sm font-bold text-ember-400 tabular-nums">
                    {formatMoney(perMonth, state.currency)}
                  </div>
                  <div className="hidden sm:block">
                    <DeleteButton label={t('delete')} onClick={() =>
                      update((prev) => ({
                        ...prev,
                        sinkingFunds: prev.sinkingFunds.filter((f) => f.id !== fund.id),
                      }))
                    }
                    />
                  </div>
                </div>
                <div className="sm:hidden mt-1 text-xs text-ember-400 font-semibold px-1">
                  {formatMoney(perMonth, state.currency)} {t('perMonth')}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            update((prev) => ({
              ...prev,
              sinkingFunds: [...prev.sinkingFunds, { id: makeId(), label: '', total: 0, month: 12 }],
            }))
          }
          className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600 transition mt-3 px-1"
        >
          <Plus size={15} /> {t('addItem')}
        </button>
      </Card>

      <Card className="bg-ember-50 border border-ember-200">
        <div className="flex items-start gap-2">
          <Info size={16} className="text-ember-400 mt-0.5 shrink-0" />
          <p className="text-xs text-ember-700">{t('autoLinkNote')}</p>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-ember-400 text-white px-4 py-3">
          <span className="text-sm font-semibold">{t('sinkingTotal')}</span>
          <span className="text-xl font-bold tabular-nums">{formatMoney(totalPerMonth, state.currency)}</span>
        </div>
      </Card>
    </div>
  );
}
