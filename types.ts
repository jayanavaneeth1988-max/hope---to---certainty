export type Lang = 'en' | 'ta';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'SGD' | 'LKR';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

export const CURRENCIES: Currency[] = [
  { code: 'INR', symbol: '₹', label: 'INR ₹' },
  { code: 'USD', symbol: '$', label: 'USD $' },
  { code: 'EUR', symbol: '€', label: 'EUR €' },
  { code: 'GBP', symbol: '£', label: 'GBP £' },
  { code: 'SGD', symbol: 'S$', label: 'SGD S$' },
  { code: 'LKR', symbol: 'Rs', label: 'LKR Rs' },
];

export const getCurrency = (code: CurrencyCode): Currency =>
  CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];

export interface ExpenseItem {
  id: string;
  label: string;
  planned: number;
  actual: number;
}

export interface InvestmentItem {
  id: string;
  label: string;
  planned: number;
  actual: number;
  totalPortfolio: number;
}

export interface SinkingFund {
  id: string;
  label: string;
  total: number;
  month: number;
}

export interface Dream {
  id: string;
  label: string;
  price: number;
  months: number;
}

export interface ChecklistState {
  [itemId: string]: boolean;
}

export interface BudgetState {
  salary: number;
  currency: CurrencyCode;
  essentials: ExpenseItem[];
  lifestyle: ExpenseItem[];
  investments: InvestmentItem[];
  sinkingFunds: SinkingFund[];
  emergencyMonthly: number;
  emergencySaved: number;
  dreams: Dream[];
  checklist: ChecklistState;
  dailyChecks: { [key: string]: boolean };
}

export const makeId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const defaultEssentials = (): ExpenseItem[] =>
  [
    'வீட்டு வாடகை / Rent',
    'மளிகை & பால் / Groceries',
    'மின்சாரம் & Wi-Fi / Utilities',
    'பெட்ரோல் / Transport',
    'EMI / கடன் தவணை',
    'மருத்துவம் / Medicine',
  ].map((label) => ({ id: makeId(), label, planned: 0, actual: 0 }));

export const defaultLifestyle = (): ExpenseItem[] =>
  [
    'வெளியே உணவு & சினிமா / Dining',
    'புது ஆடை & ஷாப்பிங் / Shopping',
    'OTT & சந்தாக்கள் / Subscriptions',
  ].map((label) => ({
    id: makeId(),
    label,
    planned: 0,
    actual: 0,
  }));

export const defaultInvestments = (): InvestmentItem[] =>
  [
    'மியூச்சுவல் ஃபண்ட் / Mutual Fund SIP',
    'தங்கம் சேமிப்பு / Gold & SGB',
    'வங்கி RD / PPF சேமிப்பு',
  ].map((label) => ({
    id: makeId(),
    label,
    planned: 0,
    actual: 0,
    totalPortfolio: 0,
  }));

export const defaultState = (): BudgetState => ({
  salary: 0,
  currency: 'INR',
  essentials: defaultEssentials(),
  lifestyle: defaultLifestyle(),
  investments: defaultInvestments(),
  sinkingFunds: [],
  emergencyMonthly: 0,
  emergencySaved: 0,
  dreams: [],
  checklist: {},
  dailyChecks: {
    d1: true,
    d2: true,
    d3: true,
    d4: true,
    d5: false,
    d6: false,
    d7: false,
    d8: false,
  },
});

const r2 = (v: number): number => Math.round(v * 100) / 100;

export const roundStoredAmounts = (s: BudgetState): BudgetState => ({
  ...s,
  salary: r2(s.salary),
  essentials: s.essentials.map((i) => ({ ...i, planned: r2(i.planned), actual: r2(i.actual) })),
  lifestyle: s.lifestyle.map((i) => ({ ...i, planned: r2(i.planned), actual: r2(i.actual) })),
  investments: (s.investments || []).map((i) => ({
    ...i,
    planned: r2(i.planned),
    actual: r2(i.actual),
    totalPortfolio: r2(i.totalPortfolio),
  })),
  sinkingFunds: s.sinkingFunds.map((f) => ({ ...f, total: r2(f.total), month: r2(f.month) })),
  emergencyMonthly: r2(s.emergencyMonthly),
  emergencySaved: r2(s.emergencySaved),
  dreams: s.dreams.map((d) => ({ ...d, price: r2(d.price), months: r2(d.months) })),
});

