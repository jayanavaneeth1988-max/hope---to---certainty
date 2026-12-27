# Project memory

## Product intent & audience

- **HOPE TO CERTAINTY**: bilingual (Tamil/English toggle) personal finance app teaching 4-step zero-based budgeting until Salary − Total Allocation = 0.
- Audience: Tamil-speaking households new to structured budgeting; must work on phones and desktop.
- Workflow: Step 1 Monthly Budget (Essentials: rent, groceries, utilities, petrol, EMI, elderly medicine; Lifestyle: dining, movies, subscriptions, clothes) with Planned vs Actual tracking → Step 2 Annual Sinking Funds (auto monthly = annual ÷ 12, fed back into Step 1) → Step 3 Emergency Fund (6-month min / 12-month ideal targets from essentials, contribution timeline + progress bars) → Step 4 Dream Planner (target price, timeline, auto 20% down payment, required monthly saving).
- **Welcome & Philosophy Guide** (from the book): 4 slides — 30-Second Reality Check (3 honest questions), Money is a Tool + Hope vs Certainty comparison card, 4-Step Journey staircase, Benefits & CTA ("Start My Budget Now" → jumps to Step 1). Presented both as a first-time onboarding modal (dismissible, shown once) and a permanent "Guide / வழிகாட்டி" tab in top navigation; slide copy uses exact bilingual strings supplied by the user.
- Extras: 30-Day Challenge checklist (4 weeks), Dashboard with "Hope vs Certainty" score ring and expense pie/bar charts, multi-currency (₹ default, plus $, €, £ etc.), persistent saving with a Reset option.

## Brand personality & voice

- "Hope to Certainty": encouraging, empowering, from financial anxiety to confidence; budgeting framed as purpose and guilt-free spending, not restriction.
- Bilingual-first: every label, guidance string, checklist item, and onboarding slide exists in Tamil and English; Tamil used for domain terms (e.g. மாத Budget, அவசியச் செலவுகள்). Guide slide titles/questions use exact user-supplied bilingual wording.

## Visual design & UX direction

- Palette: Deep Teal #114B5F (primary), Warm Orange #E86A17 (accent/highlights, CTAs, "CERTAINTY" card), White — clean, calming financial aesthetic; muted grey used for the "HOPE" (normal budget) comparison card.
- Step-based guided flow with live trackers ("amount left to allocate", over-budget warnings); progress bars for goals; score ring and charts on dashboard.
- Guide patterns: slide/modal onboarding with X dismiss and skip; staircase graphic for the 4 steps (stacked cards on mobile); side-by-side comparison cards; icon bullets (lucide); prominent orange CTA that navigates directly to Step 1.
- Responsive mobile-first layout adapting to desktop.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias (see `.bolt/prompt` for global instructions).
- Guide implemented as a dedicated component wired into App navigation; first-run dismissal remembered so onboarding doesn't repeat (reappears if browser storage cleared).
- Persistence: Supabase table syncing on input change, with local fallback; no auth layer currently — data tied to browser/cloud row, Reset button clears data.
- Translation layer: central i18n object keyed by language toggle in header; all Guide strings go through it.
- Currency is display-level formatting via a selector; amounts stored numerically.

## Open questions & assumptions

- No authentication yet — assumed single-user/device; multi-user would need auth.
- First-run onboarding flag kept locally; unclear if it should sync per-account if auth is ever added.
- Assumed sinking-fund totals always roll into Step 1 allocation; confirm whether users can opt out.
- Hope vs Certainty score formula is app-defined; may need tuning/validation.
- Currency conversion is not rate-aware — user enters amounts per selected currency.
- Whether dashboard should include bar charts in addition to pie (requested "pie/bar") is partially settled.