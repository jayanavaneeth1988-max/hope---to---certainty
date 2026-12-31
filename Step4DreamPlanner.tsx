import { useState } from 'react';
import { Sparkles, Plus, Target } from 'lucide-react';
import { Card, MoneyInput, TextInput, formatMoney, DeleteButton } from './ui';
import { StringKey } from './i18n';
import { BudgetState, Lang, makeId } from './types';
import WealthMultiplier from './WealthMultiplier';
interface Props {
  lang: Lang;
  t: (k: StringKey) => string;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

export default function Step4DreamPlanner({ lang, t, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [months, setMonths] = useState(24);

  const handleAddDream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || price <= 0 || months <= 0) return;
    update((prev) => ({
      ...prev,
      dreams: [...prev.dreams, { id: makeId(), label: name.trim(), price, months }],
    }));
    setName('');
    setPrice(0);
    setMonths(24);
  };

  const handleDelete = (id: string) => {
    update((prev) => ({
      ...prev,
      dreams: prev.dreams.filter((d) => d.id !== id),
    }));
  };

  const totalDreamPrice = state.dreams.reduce((s, d) => s + d.price, 0);
  const totalMonthlyNeeded = state.dreams.reduce(
    (s, d) => s + (d.price > 0 && d.months > 0 ? d.price / d.months : 0),
    0
  );

  return (
    <div className="space-y-5 animate-fade-up">
      {/* தலைப்பு */}
      <Card className="bg-[#11424E] text-white border-2 border-[#E87A24]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E87A24] text-white">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#FBF5E6]">{t('step4')}</h2>
            <p className="text-xs text-teal-200">{t('dreamIntro')}</p>
          </div>
        </div>
      </Card>

      {/* புதிய கனவு சேர்க்கும் படிவம் */}
      <Card className="bg-white border border-slate-200">
        <form onSubmit={handleAddDream} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#11424E] mb-1">{t('dreamName')}</label>
              <TextInput
                value={name}
                label={t('dreamName')}
                placeholder={pick('e.g. Dream Home, Car', 'உதா: கனவு இல்லம், கார்')}
                onChange={setName}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#11424E] mb-1">{t('targetPrice')}</label>
              <MoneyInput
                value={price}
                currency={state.currency}
                label={t('targetPrice')}
                onChange={setPrice}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#11424E] mb-1">{t('timelineMonths')}</label>
              <input
                type="number"
                min="1"
                max="360"
                value={months === 0 ? '' : months}
                onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-[#FBF5E6]/50 px-3 py-2.5 text-sm font-bold text-[#11424E] outline-none focus:border-[#E87A24] tabular-nums"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#E87A24] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#d16817] transition"
          >
            <Plus size={16} /> {t('addDream')}
          </button>
        </form>
      </Card>

      {/* கனவு இலக்குகள் பட்டியல் */}
      {state.dreams.length === 0 ? (
        <Card className="bg-[#FBF5E6]/60 border border-dashed border-[#11424E]/30 text-center py-8">
          <Target size={28} className="mx-auto text-[#11424E]/50 mb-2" />
          <p className="text-sm font-medium text-slate-600">
            {pick(
              'No dreams added yet. Add your first life goal above!',
              'இதுவரை கனவு இலக்குகள் எதுவும் சேர்க்கப்படவில்லை. மேலே உங்கள் முதல் கனவைச் சேருங்கள்!'
            )}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {state.dreams.map((d) => {
            const monthlySave = d.months > 0 ? d.price / d.months : 0;
            const downPayment = d.price * 0.2;
            return (
              <Card key={d.id} className="bg-white border border-slate-200">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-[#11424E]">{d.label}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {t('targetPrice')}: <span className="font-bold text-slate-700">{formatMoney(d.price, state.currency)}</span> · {d.months} {t('months')}
                    </p>
                  </div>
                  <DeleteButton label={`${t('delete')} ${d.label}`} onClick={() => handleDelete(d.id)} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="rounded-lg bg-[#FBF5E6] p-2.5 border border-[#E87A24]/30">
                    <p className="text-[11px] text-slate-600 font-medium">{t('monthlySavingNeeded')}</p>
                    <p className="font-extrabold text-[#E87A24] text-base tabular-nums mt-0.5">
                      {formatMoney(monthlySave, state.currency)} / {pick('mo', 'மாதம்')}
                    </p>
                  </div>
                  <div className="rounded-lg bg-teal-50 p-2.5 border border-teal-200">
                    <p className="text-[11px] text-slate-600 font-medium">{t('downPayment20')}</p>
                    <p className="font-extrabold text-[#11424E] text-base tabular-nums mt-0.5">
                      {formatMoney(downPayment, state.currency)}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}

          {/* மொத்த கனவு இலக்குகள் சுருக்கம் */}
          <Card className="bg-[#11424E] text-white border-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs text-teal-200">{pick('Total Dream Goals Value', 'மொத்த கனவு இலக்குகள் மதிப்பு')}</p>
                <p className="text-lg font-extrabold tabular-nums">{formatMoney(totalDreamPrice, state.currency)}</p>
              </div>
              <div className="sm:text-right">
                <p className="text-xs text-teal-200">{pick('Total Monthly Saving Needed', 'மொத்த மாதாந்திர சேமிப்பு தேவை')}</p>
                <p className="text-xl font-extrabold text-[#E87A24] tabular-nums">
                  {formatMoney(totalMonthlyNeeded, state.currency)} / {pick('mo', 'மாதம்')}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
      <WealthMultiplier lang={lang} state={state} />
    </div>
  );
}

