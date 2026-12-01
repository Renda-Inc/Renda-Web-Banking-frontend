# AGENTS.md

Working notes for anyone building on this project.

## History

This project was started in a hosted editor and moved to standalone
development on 2026-11-24. The editor is disconnected: nothing in the repo
depends on it, and the build runs on the plain Vite config in `vite.config.ts`. Work happens
directly on the `main` branch in
Renda-Inc/Renda-Web-Banking-frontend. The original source repo (first-remix-of-renda-web-individuals) was deleted
on GitHub on 2026-11-24 after the move, and no copy of it is retained.
This repo is the only Renda Web Banking codebase.

## Architecture

- TanStack Start (React 19) with file-based routing. Routes live in
  `src/routes/`: `index.tsx` is the entry / log in screen, `app.tsx` is the
  authenticated workspace shell, and the workspace pages are
  `app.overview.tsx`, `app.finance.tsx`, `app.goals.tsx`, plus
  `app.cards.tsx`, `app.expenses.tsx`, `app.insights.tsx`, `app.taxes.tsx`
  and `app.books.tsx`. Alfie is the intelligence layer, not a chatbot page.
- Shared Renda components live in `src/components/renda/`; building blocks
  from shadcn/Radix are in `src/components/ui/`.
- `src/server.ts` is the SSR entry and error wrapper; `src/lib/error-capture.ts`
  and `src/lib/error-page.ts` support it. Client errors from the root
  boundary go through `src/lib/error-reporting.ts`.
- Style: white backgrounds, primary dark #111111, brand accent #EB8F00 used
  only as a subtle accent, black primary buttons. Calm, spacious, premium;
  no enterprise dashboard styling, no KPI card grids, no excessive gradients
  or shadows. See README.md for the full design direction.

## Conventions

- Frontend only for now: build pages, flows and interactions with local
  state and sample data. Do NOT build backend services, APIs, databases or
  connectors; critical backend work is reserved for the engineering team.
- No em dashes in user-facing copy.
- Customers are "Renda users", never "Renda people".
- No AI-generated images in deliverables unless the user explicitly asks.

## Deploy

- GitHub Pages auto-deploys on every push to `main` via
  `.github/workflows/pages.yml` (same official Pages actions pattern as the
  Renda Employee Dashboard). Live at
  https://renda-inc.github.io/Renda-Web-Banking-frontend/
- The workflow builds the SPA snapshot with RENDA_WEB_SPA=1 and
  RENDA_WEB_BASE=/Renda-Web-Banking-frontend/ (both read in vite.config.ts),
  stages `.output/public` with index.html and 404.html from `_shell.html`,
  and removes `_headers`. Local dev and server builds leave both unset.

## Design foundation (user direction, 2026-11-24)

- Thesis: Revolut web meets the Apertra/Airbnb philosophy. Warm off-white
  canvas, content as large-radius white cards with soft shadows, hairlines
  only as genuine dividers, real faces and photos for people and goals,
  pill controls, generous spacing. Never KPI tiles, dense tables or admin
  styling; this is a consumer product for regular folks, it needs emotion.
- Type: SF Pro for UI and data; SF Pro Rounded (`font-display`) for
  greetings, page titles and Alfie's voice. No webfont stand-ins.
- Dark mode base is #1E1E1E (cards #262626, surfaces #2C2C2C), neutral, no
  blue tint.
- Layout: the side nav rail stays exactly as it is. The banking canvas sits
  left, next to the rail; the Alfie panel is a wide workspace (432px),
  not a thin chat strip.
- Sequence: design the individual banking side first, to the user's
  satisfaction, then apply the same foundation to business banking.
  Business mode and data stay in the code, undesigned, until then.
- Account names are "Smart Spend" and "Sense Save" (two words).

## Full redesign v2 (user approved, 2026-11-24)

The user approved Muse's full-redesign proposal ("Alfie's home, money
lives in it") and it was built the same night:

- Overview: Alfie's brief is the hero for individuals, plain-language
  sentences with inline actions; confirming an action shows a receipt in
  place ("Done. $74 is on its way to Sense Save."). The statistics
  snapshot is business-only now.
- Alfie panel is a working surface: brief, an action with an in-panel
  receipt, a "This week" watch list, earlier items, prompts, composer.
- Finance: Smart Spend is a dark hero card; Statistics is one calm panel
  of plain numbers (Money in / Money out / All movement), the coloured
  stat tiles are gone; subscriptions are soft hover rows.
- Goals: cards stand on the canvas (no wrapper panel), photo-first, each
  with one Alfie sentence under the progress bar.
- Insights is now "This week with Alfie", a story page, not charts.
- Entry: one Log In button (individual), an Alfie line under it, and
  Business Banking as a quiet text link.
- Persona is consistent: Angels Adeyemi, angels@renda.ca, initials AA
  everywhere (finance data, cards, nav rail).

## Business side designed (user direction, 2026-11-24)

The business side is now designed to the same foundation, in the same
app and mode system (the user asked for the business banking side built
out with "the other business stuff from the original", plus a Business
Banking button back on the entry screen):

- Entry: Log In (individual) and Business Banking are both proper
  buttons again; the Alfie line sits under them.
- Business Overview: Alfie's brief is the hero for Northline Studio too
  (revenue ahead of forecast, payroll covered, GST due in 12 days) with
  the Move $8,400 to Tax Reserve action and in-place receipt. The old
  statistics snapshot section is gone for both modes.
- SmartReserve goals: standalone cards, one Alfie sentence per reserve.
- Expenses summary is one calm panel of plain numbers, not tiles.
- Expenses, Taxes and Books: left-aligned canvas, SF Pro Rounded
  titles, same panel language. Business Finance and team Cards inherit
  the v2 treatment (dark first account card, plain statistics).

## Business suite navigation (user decision, 2026-11-24)

Expenses, Books and Tax Readiness are NOT in the side rail. The rail's
business utility icons were removed entirely. The suite is a floating dock: a dark pill bar (Expenses / Books /
Tax Readiness, active one white) stuck to the bottom of the banking
column on EVERY business screen, rendered by the app shell after the
Outlet. The user chose the dock over an in-flow top bar because a top
bar made business page headers sit lower than individual ones; the dock
takes no layout space, so headers align exactly across modes. A slide-in suite drawer was mocked and rejected by the user (it
also rendered broken: fixed-position elements inside the pages' animated
`rise` container get positioned against that container, not the
viewport). Do not re-add rail icons for these screens.

## Business suite redesign (Alfie-first, user approved 2026-11-24)

After a competitor review (Ramp, Brex, Xero JAX, QuickBooks, Digits,
Mercury Books, Relay, Found), the three suite screens were rebuilt on one
pattern: Alfie states what it has done, then hands the owner only what
needs them. The data already carried per-expense `reasoning` and
`confidence`; the screens now surface them.

- Expenses: Alfie hero (filed count and percent, what is waiting), then a
  "Needs your review" triage queue: one card per pending expense with
  Alfie's reasoning, its filed category and confidence, a one-tap Confirm
  (which teaches Alfie via confidence 1 plus a reasoning note) or
  Change/Review opening the detail sheet. Filters collapsed behind a
  toggle (search always visible); list rows unstriped.
- Books: Alfie narrative hero for the period, the four period numbers as
  one calm panel (no tiles), the reconciliation list promoted directly
  under it as "Needs your attention" with a button into the Expenses
  review queue, balance sheet retitled in plain language (What you own /
  What you owe / What's yours, accounting terms kept as secondary
  labels).
- Tax Readiness: the next obligation is the hero (name, due, amount,
  reserve coverage), with the set-aside mechanic visible in the hero:
  "Alfie sets aside 8% of every deposit into Tax Reserve" with a working
  toggle. GST and deductibility numbers are calm panels, deadlines and
  records unstriped, and every "Alfie is watching" item that can act now
  has an action (review in Expenses, jump to the record, flag for the
  accountant, add a claim).

## Business Cards redesign (user approved after competitor review, 2026-11-25)

Research (Ramp, Brex, Mercury, Float, Relay, Airwallex, Rippling) found
card platforms organise around the limit and the spend, not the
cardholder, and that receipt policy is now an enforcement mechanism
(auto-freeze when documentation is missing). Business Cards rebuilt:

- Team card model is real state now: numeric monthly/per-transaction
  limits, category restrictions, ATM/international/online toggles,
  approval rule, lifecycle status (active / frozen / pending =
  waiting for activation), receipt threshold + auto-freeze toggle,
  temporary limit with an expiry, per-card transactions with receipt
  states, and an activity trail. The issue flow's controls are kept on
  the card and editable afterwards (they used to be discarded).
- Main page: Alfie hero (team spend vs limits, near-limit cards,
  receipts being chased, pending activations), search + team filter,
  card rows as spend objects (spent of limit, utilisation bar, status
  pill with a next-action line), and a "Recurring on team cards" strip
  where Alfie flags duplicates across cards.
- Card sub-page (in-app detail view): Alfie's read on the card, Spend
  this cycle with transactions and receipt states, Spending controls
  (limits, categories, approval, channel toggles, temporary limit that
  reverts itself), Receipt policy (threshold, freeze-when-overdue,
  missing list with chase status), card art + existing Information /
  Freeze / Security actions, activation for pending cards, and the
  activity trail. Personal cards unchanged.

## Dead ends closed (user direction, 2026-11-30)

The user asked for screens behind anything pending or any button that
led nowhere. Audit found four, all fixed:

- Alfie panel: the prompt chips and the composer were decorative. They
  are now a working conversation: chips send immediately, typed
  questions get Alfie replies drawn from the app's own sample facts
  (keyword responder in alfie-panel.tsx), thread renders above the
  composer.
- Settings: the rail Settings button and the profile menu items (My
  Profile, My Renda Plan, Help) led nowhere. There is now a real
  /app/settings route with tabs via the `tab` search param: Profile
  (editable, Renda ID copy), Plan (switchable plans), Notifications
  (working toggles), Security (2FA, password change, session sign-out),
  Help (FAQ accordion + support form with a sent state).
- Overview: "Send money" and the Recent people/payees avatars were
  inert. They now open the Finance MoneyFlows dialogs; a person opens
  Send to a Renda user with that contact preset.
- Expenses: "Attach receipt" was a coming-soon toast. It is now a real
  attach flow (file picker, attached state with Alfie's match note,
  remove), held in per-expense state in the Expenses screen.
