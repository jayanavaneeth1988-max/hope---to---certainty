import { CheckCircle2, Circle, Award, Flame } from 'lucide-react';
import { BudgetState, Lang } from './types';

interface Props {
  lang: Lang;
  state: BudgetState;
  update: (updater: (prev: BudgetState) => BudgetState) => void;
}

const DAYS_30 = [
  { id: 'd1', en: 'Day 1: Enter your exact monthly income', ta: 'நாள் 1: மாத வருமானத்தைப் பதியுங்கள்' },
  { id: 'd2', en: 'Day 2: Discuss 3 family money dreams', ta: 'நாள் 2: குடும்பத்தின் 3 பணக் கனவுகளைப் பேசுங்கள்' },
  { id: 'd3', en: 'Day 3: Plan your essential expenses', ta: 'நாள் 3: அவசியச் செலவுத் திட்டம் போடுங்கள்' },
  { id: 'd4', en: 'Day 4: Set your lifestyle spending limit', ta: 'நாள் 4: விருப்பச் செலவு வரம்பு முடிவு செய்யுங்கள்' },
  { id: 'd5', en: 'Day 5: Track every expense today', ta: 'நாள் 5: இன்றைய எல்லாச் செலவையும் பதியுங்கள்' },
  { id: 'd6', en: 'Day 6: Find & cancel 1 unused subscription', ta: 'நாள் 6: பயன்படுத்தாத ஒரு சந்தாவைக் கண்டுபிடியுங்கள்' },
  { id: 'd7', en: 'Day 7: Week 1 family money talk (15 mins)', ta: 'நாள் 7: முதல் வார குடும்பப் பண உரையாடல் (15 நிமிடம்)' },
  { id: 'd8', en: 'Day 8: List all annual sinking fund expenses', ta: 'நாள் 8: வருடச் செலவுகளைப் பட்டியலிடுங்கள்' },
  { id: 'd9', en: 'Day 9: Divide each by 12 & allocate monthly', ta: 'நாள் 9: ஒவ்வொன்றையும் 12-ஆல் வகுத்து ஒதுக்குங்கள்' },
  { id: 'd10', en: 'Day 10: Spend ₹0 on unnecessary items today', ta: 'நாள் 10: ஒரு நாள் தேவையற்ற செலவு இல்லாமல் இருங்கள்' },
  { id: 'd11', en: 'Day 11: Review electricity & mobile bills', ta: 'நாள் 11: மின்சார / மொபைல் கட்டணத்தை மதிப்பாய்வு செய்யுங்கள்' },
  { id: 'd12', en: 'Day 12: Mark insurance renewal dates', ta: 'நாள் 12: காப்பீட்டுப் புதுப்பிப்புத் தேதிகளைக் குறியுங்கள்' },
  { id: 'd13', en: 'Day 13: List all loans, EMIs & interest rates', ta: 'நாள் 13: கடன்கள், EMI, வட்டி விகிதங்களை எழுதுங்கள்' },
  { id: 'd14', en: 'Day 14: Week 2 family money talk', ta: 'நாள் 14: இரண்டாம் வார குடும்பப் பண உரையாடல்' },
  { id: 'd15', en: 'Day 15: Decide a separate bank account for Emergency Fund', ta: 'நாள் 15: அவசர நிதிக்குத் தனிக் கணக்கு முடிவு செய்யுங்கள்' },
  { id: 'd16', en: 'Day 16: Transfer first deposit to Emergency Fund', ta: 'நாள் 16: அவசர நிதியின் முதல் தொகையைச் சேருங்கள்' },
  { id: 'd17', en: 'Day 17: Make 1-month essentials your first target', ta: 'நாள் 17: 1 மாத அவசியச் செலவை முதல் இலக்காக்குங்கள்' },
  { id: 'd18', en: 'Day 18: Check your Money Leak Detector result', ta: 'நாள் 18: பணக் கசிவு முடிவைப் பாருங்கள்' },
  { id: 'd19', en: 'Day 19: Teach a saving habit to your child', ta: 'நாள் 19: குழந்தைக்குச் சேமிப்புப் பழக்கத்தைச் சொல்லிக் கொடுங்கள்' },
  { id: 'd20', en: 'Day 20: Delay an impulse buy by 48 hours', ta: 'நாள் 20: வாங்க நினைத்த ஒன்றை 48 மணி நேரம் தள்ளிப்போடுங்கள்' },
  { id: 'd21', en: 'Day 21: Week 3 family money talk', ta: 'நாள் 21: மூன்றாம் வார குடும்பப் பண உரையாடல்' },
  { id: 'd22', en: 'Day 22: Verify your dream goal target amounts', ta: 'நாள் 22: கனவு இலக்குத் தொகைகளைச் சரிபாருங்கள்' },
  { id: 'd23', en: 'Day 23: Check your dream achievement date', ta: 'நாள் 23: கனவுத் தேதியைப் பாருங்கள்' },
  { id: 'd24', en: 'Day 24: Set up auto-debit for monthly SIP/savings', ta: 'நாள் 24: சேமிப்புக்கு Auto-debit பற்றி யோசியுங்கள்' },
  { id: 'd25', en: 'Day 25: Read & understand investment risks', ta: 'நாள் 25: முதலீட்டு அபாயங்களைப் பற்றிப் படியுங்கள்' },
  { id: 'd26', en: 'Day 26: Verify bank account Nominee details', ta: 'நாள் 26: வங்கிக் கணக்கு Nominee விவரம் சரிபாருங்கள்' },
  { id: 'd27', en: 'Day 27: Tell your spouse where key documents are kept', ta: 'நாள் 27: முக்கிய ஆவணங்கள் எங்கே என்று துணைவரிடம் சொல்லுங்கள்' },
  { id: 'd28', en: 'Day 28: Check your Family Money Health Score', ta: 'நாள் 28: பண மதிப்பெண்ணைப் பாருங்கள்' },
  { id: 'd29', en: 'Day 29: Plan next month’s zero-based budget', ta: 'நாள் 29: அடுத்த மாதத் திட்டத்தைப் போடுங்கள்' },
  { id: 'd30', en: 'Day 30: Celebrate & share this challenge with 1 friend!', ta: 'நாள் 30: கொண்டாடுங்கள், ஒரு நண்பருக்கு இந்தச் சவாலைப் பகிருங்கள்' },
];

export default function Challenge({ lang, state, update }: Props) {
  const pick = (en: string, ta: string) => (lang === 'ta' ? ta : en);
  const doneCount = DAYS_30.filter((d) => state.checklist[d.id]).length;

  const toggle = (id: string) => {
    update((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] },
    }));
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="rounded-2xl p-5 bg-[#11424E] text-white border-2 border-[#E87A24]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame size={22} className="text-[#E87A24]" />
            <h2 className="text-lg font-extrabold text-[#FBF5E6]">
              {pick('🔥 30-Day HOPE → CERTAINTY Challenge', '🔥 30 நாள் HOPE → CERTAINTY சவால்')}
            </h2>
          </div>
          <span className="rounded-full bg-[#E87A24] px-3 py-1 text-xs font-extrabold text-white">
            {doneCount} / 30
          </span>
        </div>
        <p className="text-xs text-teal-200 mt-1">
          {pick('Do this together as husband & wife to build a lifelong money habit!', 'முடிந்த நாளுக்கு டிக் செய்யுங்கள். கணவன்-மனைவி சேர்ந்து செய்யுங்கள்!')}
        </p>
        {doneCount === 30 && (
          <div className="mt-3 rounded-xl bg-emerald-600 p-3 flex items-center gap-2 text-sm font-bold text-white">
            <Award size={20} />
            {pick('🎉 Congratulations! You earned the CERTAINTY CHAMPION Badge!', '🎉 வாழ்த்துக்கள்! நீங்கள் CERTAINTY CHAMPION பேட்ஜை வென்றுவிட்டீர்கள்!')}
          </div>
        )}
      </div>

      <div className="space-y-2">
        {DAYS_30.map((d) => {
          const checked = Boolean(state.checklist[d.id]);
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => toggle(d.id)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left text-xs sm:text-sm transition ${
                checked ? 'bg-[#FBF5E6] border-[#E87A24] font-bold text-[#11424E]' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {checked ? <CheckCircle2 size={20} className="text-[#E87A24] shrink-0" /> : <Circle size={20} className="text-slate-300 shrink-0" />}
              <span>{lang === 'ta' ? d.ta : d.en}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

      })}
    </div>
  );
}
