import type { Lang } from './types';

const strings = {
  appName: { en: 'HOPE TO CERTAINTY', ta: 'நம்பிக்கையிலிருந்து உறுதிக்கு' },
  tagline: {
    en: 'Intentional Money Planner — Give every rupee a purpose',
    ta: 'நோக்கத்துடன் கூடிய பணத் திட்டமிடல் — ஒவ்வொரு ரூபாய்க்கும் ஒரு நோக்கம்',
  },
  dashboard: { en: 'Dashboard', ta: 'டாஷ்போர்டு' },
  step: { en: 'Step', ta: 'படி' },
  step1: { en: 'Monthly Budget', ta: 'மாத Budget' },
  step2: { en: 'Annual Sinking Funds', ta: 'வருட Budget' },
  step3: { en: 'Emergency Fund', ta: 'அவசரகால நிதி' },
  step4: { en: 'Dream & Goal Planner', ta: 'எதிர்காலத் திட்டங்கள்' },
  challenge: { en: '30-Day Challenge', ta: '30-நாள் சவால்' },
  monthlySalary: { en: 'Monthly Salary (Take-home)', ta: 'மாதச் சம்பளம்' },
  salaryPlaceholder: { en: 'Enter your take-home salary', ta: 'உங்கள் சம்பளத்தை உள்ளிடுங்கள்' },
  essentials: { en: 'Essential Expenses', ta: 'அவசியச் செலவுகள்' },
  lifestyle: { en: 'Lifestyle Expenses', ta: 'விருப்பச் செலவுகள்' },
  planned: { en: 'Planned', ta: 'திட்டமிடப்பட்டது' },
  actual: { en: 'Actual Spent', ta: 'செலவழித்தது' },
  category: { en: 'Category', ta: 'பிரிவு' },
  addItem: { en: 'Add item', ta: 'புதிய பொருள்' },
  totalPlanned: { en: 'Total Planned', ta: 'மொத்த திட்டம்' },
  totalActual: { en: 'Total Actual', ta: 'மொத்த செலவு' },
  salaryLeft: { en: 'Left to Allocate', ta: 'மீதமுள்ள நிதி' },
  allocated: { en: 'Allocated', ta: 'ஒதுக்கப்பட்டது' },
  balanced: { en: 'Balanced! Salary fully allocated.', ta: 'சமநிலை! சம்பளம் முழுமையாக ஒதுக்கப்பட்டது.' },
  overBudget: { en: 'Over budget! Reduce allocations.', ta: 'வரவு செலவுக்கு மீறியது! குறைக்கவும்.' },
  sinkingIntro: {
    en: 'List once-a-year costs and we save for them monthly.',
    ta: 'வருடம் ஒருமுறை வரும் செலவுகளை பட்டியலிடுங்கள் - மாதம் தோறும் சேமிக்கலாம்.',
  },
  annualCost: { en: 'Annual Cost', ta: 'வருடச் செலவு' },
  perMonth: { en: 'per month', ta: 'மாதம் ஒன்றுக்கு' },
  sinkingTotal: { en: 'Total Sinking Funds / month', ta: 'மொத்த Sinking Fund / மாதம்' },
  autoLinkNote: {
    en: 'This amount is automatically added to your monthly budget (Step 1).',
    ta: 'இந்த தொகை தானாகவே மாத Budget-ல் (படி 1) சேர்க்கப்படும்.',
  },
  essentialFromStep1: { en: 'Essential Monthly Expenses (from Step 1)', ta: 'அவசியச் செலவு (படி 1-லிருந்து)' },
  minTarget: { en: 'Minimum Target (6 months)', ta: 'குறைந்தபட்ச இலக்கு (6 மாதம்)' },
  idealTarget: { en: 'Ideal Target (12 months)', ta: 'சிறந்த இலக்கு (12 மாதம்)' },
  monthlyContribution: { en: 'Monthly Contribution', ta: 'மாதச் சேமிப்பு' },
  alreadySaved: { en: 'Already Saved', ta: 'இதுவரை சேமித்தது' },
  monthsToMin: { en: 'Months to Minimum', ta: 'குறைந்தபட்ச இலக்குக்கு மாதம்' },
  monthsToIdeal: { en: 'Months to Ideal', ta: 'சிறந்த இலக்குக்கு மாதம்' },
  months: { en: 'months', ta: 'மாதங்கள்' },
  years: { en: 'yrs', ta: 'வருடம்' },
  reached: { en: 'Reached!', ta: 'அடைந்தது!' },
  emergencyProgress: { en: 'Emergency Fund Progress', ta: 'அவசரகால நிதி முன்னேற்றம்' },
  dreamIntro: {
    en: 'Name your dream, set a price and a timeline.',
    ta: 'உங்கள் கனவை பெயரிடுங்கள், விலை மற்றும் நேரத்தை நிர்ணயிக்கவும்.',
  },
  dreamName: { en: 'Dream (e.g. Car, House, Business)', ta: 'கனவு (உதா: கார், வீடு, வணிகம்)' },
  targetPrice: { en: 'Target Price', ta: 'இலக்கு விலை' },
  timelineMonths: { en: 'Timeline (months)', ta: 'காலஅளவு (மாதம்)' },
  downPayment20: { en: '20% Down Payment', ta: '20% முன்பணம்' },
  monthlySavingNeeded: { en: 'Monthly Saving Needed', ta: 'மாதச் சேமிப்பு தேவை' },
  addDream: { en: 'Add Dream', ta: 'கனவை சேர்' },
  hopeVsCertainty: { en: 'Hope vs Certainty Score', ta: 'நம்பிக்கை vs உறுதி மதிப்பெண்' },
  scoreIntro: {
    en: 'Complete all 4 steps to move from Hope to Certainty.',
    ta: 'நம்பிக்கையிலிருந்து உறுதிக்கு - 4 படிகளையும் முடிக்கவும்.',
  },
  expenseDistribution: { en: 'Expense Distribution', ta: 'செலவு பங்கீடு' },
  budgetSummary: { en: 'Budget Summary', ta: 'பட்ஜெட் சுருக்கம்' },
  sinkingFundsShort: { en: 'Sinking Funds', ta: 'Sinking Funds' },
  emergency: { en: 'Emergency', ta: 'அவசரகாலம்' },
  dreamsShort: { en: 'Dreams', ta: 'கனவுகள்' },
  challengeIntro: {
    en: 'One month to turn hope into a habit.',
    ta: 'நம்பிக்கையை பழக்கமாக்க ஒரு மாதம்.',
  },
  week: { en: 'Week', ta: 'வாரம்' },
  challengeDone: { en: 'completed', ta: 'முடிந்தது' },
  currency: { en: 'Currency', ta: 'நாணயம்' },
  save: { en: 'Save', ta: 'சேமி' },
  saved: { en: 'All changes saved', ta: 'அனைத்தும் சேமிக்கப்பட்டது' },
  saving: { en: 'Saving...', ta: 'சேமிக்கிறது...' },
  saveFailed: { en: 'Save failed - retrying', ta: 'சேமிப்பு தோல்வி - மீண்டும் முயற்சி' },
  reset: { en: 'Reset All Data', ta: 'எல்லாவற்றையும் அழி' },
  resetConfirm: {
    en: 'Delete all budget data? This cannot be undone.',
    ta: 'எல்லா பட்ஜெட் தரவுகளையும் நீக்கவா? இதை மீட்டல் சாத்தியமில்லை.',
  },
  overview: { en: 'Overview', ta: 'மேலோட்டம்' },
  zero: { en: '₹0', ta: '₹0' },
  language: { en: 'தமிழ்', ta: 'English' },
  delete: { en: 'Delete', ta: 'நீக்கு' },
  sure: { en: 'Are you sure?', ta: 'உறுதியா?' },
  na: { en: '-', ta: '-' },
  guide: { en: 'Guide', ta: 'வழிகாட்டி' },
  next: { en: 'Next', ta: 'அடுத்து' },
  back: { en: 'Back', ta: 'பின்செல்' },
  skip: { en: 'Skip', ta: 'தாண்டவும்' },
} as const;

export type StringKey = keyof typeof strings;

export const makeT = (lang: Lang) => (key: StringKey): string => strings[key][lang];

export const challengeData: {
  week: { en: string; ta: string };
  items: { id: string; en: string; ta: string }[];
}[] = [
  {
    week: { en: 'Week 1: Awareness', ta: 'வாரம் 1: விழிப்புணர்வு' },
    items: [
      { id: 'w1a', en: 'Write down your exact take-home salary', ta: 'உங்கள் சம்பளத்தை துல்லியமாக எழுதுங்கள்' },
      { id: 'w1b', en: 'Track every expense for 7 days', ta: '7 நாட்களும் ஒவ்வொரு செலவையும் குறியுங்கள்' },
      { id: 'w1c', en: 'List all your EMI and loan obligations', ta: 'எல்லா EMI / கடன் கடமைகளையும் பட்டியலிடுங்கள்' },
      { id: 'w1d', en: 'Cancel one unused subscription', ta: 'பயன்படுத்தாத ஒரு subscription-ஐ ரத்து செய்யுங்கள்' },
    ],
  },
  {
    week: { en: 'Week 2: Essentials', ta: 'வாரம் 2: அவசியச் செலவுகள்' },
    items: [
      { id: 'w2a', en: 'Build your Step 1 essential expenses list', ta: 'படி 1 அவசியச் செலவுகளை பட்டியலிடுங்கள்' },
      { id: 'w2b', en: 'Compare planned vs actual for essentials', ta: 'அவசியச் செலவுகளை திட்டம் vs உண்மையாக ஒப்பிடுங்கள்' },
      { id: 'w2c', en: 'Cut one lifestyle expense this week', ta: 'இந்த வாரம் ஒரு விருப்பச் செலவை குறையுங்கள்' },
      { id: 'w2d', en: 'Set your sinking funds for the year', ta: 'வருட Sinking Fund-களை அமையுங்கள்' },
    ],
  },
  {
    week: { en: 'Week 3: Protection', ta: 'வாரம் 3: பாதுகாப்பு' },
    items: [
      { id: 'w3a', en: 'Open a separate emergency fund account', ta: 'தனி அவசரகால நிதி கணக்கு தொடங்குங்கள்' },
      { id: 'w3b', en: 'Make your first emergency contribution', ta: 'முதல் அவசரகால சேமிப்பை செய்யுங்கள்' },
      { id: 'w3c', en: 'Review health insurance for the family', ta: 'குடும்ப மருத்துவ காப்பீட்டை சரிபாருங்கள்' },
      { id: 'w3d', en: 'Automate the emergency contribution', ta: 'அவசரகால சேமிப்பை தானியங்கி ஆக்குங்கள்' },
    ],
  },
  {
    week: { en: 'Week 4: Future', ta: 'வாரம் 4: எதிர்காலம்' },
    items: [
      { id: 'w4a', en: 'Write down your biggest dream', ta: 'உங்கள் பெரிய கனவை எழுதுங்கள்' },
      { id: 'w4b', en: 'Calculate its monthly saving need', ta: 'அதன் மாதச் சேமிப்பை கணக்கிடுங்கள்' },
      { id: 'w4c', en: 'Balance your budget to zero', ta: 'பட்ஜெட்டை சுழியத்திற்கு சமப்படுத்துங்கள்' },
      { id: 'w4d', en: 'Share your plan with your family', ta: 'உங்கள் திட்டத்தை குடும்பத்தினருடன் பகிருங்கள்' },
    ],
  },
];
