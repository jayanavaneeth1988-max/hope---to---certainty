import { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  Heart,
  ShieldCheck,
  Gem,
  ArrowRight,
  ArrowLeft,
  X,
  CircleHelp,
  Coins,
  CalendarClock,
  Flame,
} from 'lucide-react';
import { Card } from './ui';
import { makeT, StringKey } from '@/lib/i18n';
import { Lang } from '@/lib/types';

interface Props {
  lang: Lang;
  onNavigate: (tab: 'step1') => void;
  isModal?: boolean;
  onClose?: () => void;
}

export default function Guide({ lang, onNavigate, isModal = false, onClose }: Props) {
  const [slide, setSlide] = useState(0);
  const t = makeT(lang);
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);

  const questions = [
    {
      icon: <CircleHelp size={18} />,
      en: "Can you say exactly where last month's salary went?",
      ta: 'போன மாதம் சம்பாதித்த பணம் எங்கெங்கே போனது என்று சொல்ல முடியுமா?',
    },
    {
      icon: <CalendarClock size={18} />,
      en: 'Where is the money for the next festival or school fee right now?',
      ta: 'அடுத்த பண்டிகைச் செலவுக்கான பணம் இப்போது எங்கே இருக்கிறது?',
    },
    {
      icon: <Flame size={18} />,
      en: 'If your salary stops tomorrow, how many months can your family survive?',
      ta: 'நாளையே சம்பளம் நின்றால், குடும்பம் எத்தனை மாதம் நடக்கும்?',
    },
  ];

  const hopeBullets = [
    { en: 'Thinking after salary arrives', ta: 'சம்பளம் வந்த பிறகு யோசிப்பது' },
    { en: "Saving only what's left", ta: 'மீதமுள்ளதை மட்டும் சேமிப்பது' },
    { en: 'Taking loans for festivals / emergencies', ta: 'பண்டிகை / அவசர செலவுகளுக்கு கடன் வாங்குவது' },
  ];
  const certaintyBullets = [
    { en: 'Planning before salary arrives', ta: 'சம்பளம் வருவதற்கு முன்பே திட்டமிடுவது' },
    { en: 'Dividing annual expenses by 12', ta: 'வருடச் செலவுகளை 12-ல் பிரிப்பது' },
    { en: 'Separate emergency fund', ta: 'தனி அவசரகால நிதி' },
  ];

  const stairs = [
    {
      title: pick('Monthly Budget', 'மாத Budget'),
      sub: pick("Where does this month's money go?", 'இந்த மாதம் பணம் எங்கே போகும்?'),
      cls: 'bg-teal-100 text-teal-800',
    },
    {
      title: pick('Annual Sinking Funds', 'வருட Budget'),
      sub: pick('Ready for annual costs? ÷ 12', 'வருடச் செலவுக்குத் தயாரா? ÷ 12'),
      cls: 'bg-teal-300 text-teal-900',
    },
    {
      title: pick('Emergency Fund', 'அவசரகால நிதி'),
      sub: pick('If income stops? 6-12 months', 'வருமானம் நின்றால்? 6-12 மாதம்'),
      cls: 'bg-teal-600 text-white',
    },
    {
      title: pick('Dream & Goal Planner', 'எதிர்காலத் திட்டங்கள்'),
      sub: pick('When do I get my dream? 20% down payment', 'என் கனவு எப்போது? 20% முன்பணம்'),
      cls: 'bg-ember-400 text-white',
    },
  ];

  const benefits = [
    {
      icon: <ClipboardList size={20} />,
      title: pick('Clear planning', 'தெளிவான திட்டமிடல்'),
      sub: pick('Every rupee gets a job before the month begins.', 'மாதம் தொடங்கும் முன்பே ஒவ்வொரு ரூபாய்க்கும் வேலை கிடைக்கும்.'),
    },
    {
      icon: <Heart size={20} />,
      title: pick('Guilt-free spending', 'குற்ற உணர்வின்றி செலவழிப்பது'),
      sub: pick('Fun money is planned, so you enjoy it fully.', 'மகிழ்ச்சிக்கான பணமும் திட்டமிடப்படுவதால் மனச்சோர்வில்லாமல் அனுபவிக்கலாம்.'),
    },
    {
      icon: <ShieldCheck size={20} />,
      title: pick('Zero stress in festivals & emergencies', 'பண்டிகை, அவசர சமயங்களில் அழுத்தம் இல்லை'),
      sub: pick('Sinking funds and emergency fund are already waiting.', 'Sinking Fund-களும் அவசரகால நிதியும் ஏற்கனவே தயாராக இருக்கும்.'),
    },
    {
      icon: <Gem size={20} />,
      title: pick('True value for hard-earned money', 'கஷ்டப்பட்டு சம்பாதித்த பணத்திற்கு உண்மையான மதிப்பு'),
      sub: pick('You decide where it goes — not luck.', 'பணம் எங்கு போக வேண்டும் என்பதை நீங்களே முடிவு செய்வீர்கள்.'),
    },
  ];

  const titles = [
    pick('30-Second Reality Check', 'படிக்கும் முன்... 30 வினாடி'),
    pick('Money is a Tool', 'பணம் ஒரு கருவி'),
    pick('The 4-Step Journey', 'நம்பிக்கையிலிருந்து உறுதிக்கு 4 படிகள்'),
    pick('Benefits of Budgeting This Way', 'இப்படி Budget செய்வதால் கிடைக்கும் நன்மைகள்'),
  ];

  const last = slide === 3;

  return (
    <div className="relative">
      {isModal && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t('skip')}
          className="absolute top-0 right-0 z-10 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={18} />
        </button>
      )}

      <div className="flex items-center gap-2 mb-4 pr-10">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember-400 text-white">
          <BookOpen size={18} />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ember-500">
            {t('guide')} · {slide + 1}/4
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-teal-700 leading-tight">{titles[slide]}</h2>
        </div>
      </div>

      {slide === 0 && (
        <div className="space-y-3 animate-fade-up">
          {questions.map((q, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/60 p-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
                {q.icon}
              </span>
              <div>
                <p className="text-[11px] font-bold text-ember-500">{pick('Question', 'கேள்வி')} {i + 1}</p>
                <p lang={lang} className="text-sm font-medium text-slate-700 leading-relaxed">
                  {lang === 'ta' ? q.ta : q.en}
                </p>
              </div>
            </div>
          ))}
          <div className="rounded-xl bg-ember-400 px-4 py-3 text-white">
            <p lang={lang} className="text-sm font-bold leading-relaxed">
              {pick(
                "If the answer to even one question is \"I don't know\", this app is for you.",
                "இதில் ஒரு கேள்விக்கு கூட பதில் 'தெரியல' என்றால், இந்த ஆப் உங்களுக்காகவே."
              )}
            </p>
          </div>
        </div>
      )}

      {slide === 1 && (
        <div className="space-y-4 animate-fade-up">
          <div className="flex items-start gap-3 rounded-xl bg-teal-50 p-4">
            <Coins size={20} className="shrink-0 text-teal-700 mt-0.5" />
            <p lang={lang} className="text-sm text-slate-700 leading-relaxed">
              {pick(
                'Money has no emotion or shape; it takes the shape of how you use it. A budget is NOT to restrict your joy — it is to give every rupee a PURPOSE and guilt-free permission to spend.',
                'பணம் எந்த உணர்வும் அற்றது; நீங்கள் பயன்படுத்தும் விதத்தில் வடிவம் எடுக்கும். Budget உங்கள் மகிழ்ச்சியைக் கட்டுப்படுத்த அல்ல — ஒவ்வொரு ரூபாய்க்கும் ஒரு நோக்கத்தையும், குற்ற உணர்வின்றி செலவழிக்க அனுமதியையும் தருவதற்கே.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                {pick('Normal Budget', 'சாதாரண Budget')}
              </p>
              <p className="text-sm font-extrabold text-slate-600 mb-2">{pick('HOPE', 'நம்பிக்கை')}</p>
              <ul className="space-y-1.5">
                {hopeBullets.map((b, i) => (
                  <li key={i} lang={lang} className="text-sm text-slate-600 flex gap-2 leading-snug">
                    <span className="text-slate-300">•</span> {lang === 'ta' ? b.ta : b.en}
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-500">
                {pick('"I hope we manage."', '"எப்படியோ நடத்துவோம்."')}
              </p>
            </div>

            <div className="rounded-xl border-2 border-teal-600 bg-teal-700 p-4 text-white shadow-lifted">
              <p className="text-[11px] font-bold uppercase tracking-wide text-teal-200">
                {pick('Hope to Certainty Budget', 'Hope to Certainty Budget')}
              </p>
              <p className="text-sm font-extrabold text-ember-300 mb-2">{pick('CERTAINTY', 'உறுதி')}</p>
              <ul className="space-y-1.5">
                {certaintyBullets.map((b, i) => (
                  <li key={i} lang={lang} className="text-sm text-teal-50 flex gap-2 leading-snug">
                    <span className="text-ember-300">✓</span> {lang === 'ta' ? b.ta : b.en}
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white">
                {pick('"I know we are ready."', '"நாங்கள் தயாராக இருக்கிறோம்."')}
              </p>
            </div>
          </div>
        </div>
      )}

      {slide === 2 && (
        <div className="animate-fade-up">
          <div className="hidden sm:flex items-end gap-2 pt-6">
            {stairs.map((s, i) => (
              <div
                key={i}
                className={`flex-1 flex flex-col justify-end rounded-t-xl p-3 min-h-[90px] ${s.cls}`}
                style={{ height: `${110 + i * 45}px` }}
              >
                <span className="text-[11px] font-bold opacity-70">{t('step')} {i + 1}</span>
                <p lang={lang} className="text-sm font-extrabold leading-tight">{s.title}</p>
                <p lang={lang} className="text-[11px] opacity-85 leading-snug mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="sm:hidden space-y-2">
            {stairs.map((s, i) => (
              <div key={i} className={`flex items-center gap-3 rounded-xl p-3 ${s.cls}`}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/25 text-sm font-extrabold">
                  {i + 1}
                </span>
                <div>
                  <p lang={lang} className="text-sm font-extrabold leading-tight">{s.title}</p>
                  <p lang={lang} className="text-[11px] opacity-85">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">
            {pick('Climb one step at a time — each step feeds the next.', 'ஒரு படி படிப்படியாக ஏறுங்கள் — ஒவ்வொரு படியும் அடுத்த படிக்கு வழி வகுக்கும்.')}
          </p>
        </div>
      )}

      {slide === 3 && (
        <div className="space-y-3 animate-fade-up">
          {benefits.map((b, i) => (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
                {b.icon}
              </span>
              <div>
                <p lang={lang} className="text-sm font-bold text-teal-700">{b.title}</p>
                <p lang={lang} className="text-xs text-slate-500 leading-relaxed mt-0.5">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition disabled:opacity-0 hover:bg-slate-100"
        >
          <ArrowLeft size={16} /> {t('back')}
        </button>

        <div className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t('step')} ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${i === slide ? 'w-6 bg-ember-400' : 'w-2 bg-slate-200 hover:bg-slate-300'}`}
            />
          ))}
        </div>

        {last ? (
          <button
            type="button"
            onClick={() => onNavigate('step1')}
            className="flex items-center gap-2 rounded-xl bg-ember-400 px-4 sm:px-5 py-2.5 text-sm font-bold text-white shadow-lifted transition hover:bg-ember-500 hover:scale-[1.02] active:scale-95"
          >
            <span lang={lang}>{pick('Start My Budget Now', 'இப்போதே தொடங்கலாம்')}</span>
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSlide((s) => Math.min(3, s + 1))}
            className="flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            {t('next')} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
