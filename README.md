# Deal Radar — OpenUI edition

**Ask once, get the right screen.** Deal Radar turns free AI credits, trials and
hackathons into scored, tappable cards with the traps priced in — instead of a
wall of chat text you have to re-read every morning.

Built for **Burn The Chat** (Application track + Best Use of Monid).

## Why this screen, not chat

- **Every answer is a screen.** "What closes this week?", "No card needed",
  "I have 20 hours", "Compare top 4" — each returns a different composed
  interface (cards, table, checklist, budget plan), streamed line by line as
  OpenUI Lang and rendered by `@openuidev/react-lang`.
- **Scores you can audit.** Every card shows its breakdown
  (value / no-card / effort / urgency). No black-box ranking.
- **Traps first.** Card requirements, auto-renewals, vote-based ranking and
  payout conditions are on the card, not in a footnote.
- **Tap, don't type.** Card buttons fire OpenUI actions that compose the next
  screen (action plan, comparison).

## How it works

```
question ──► planner / model ──► OpenUI Lang (streamed) ──► <Renderer> ──► tappable screen
                                        ▲
live data ──► Monid discover → inspect → run ──┘   (server proxy, key stays server-side)
```

- `src/library.tsx` — the component contract (Stack, Header, MetricStrip,
  DealCard, CompareTable, Checklist, MonidPipeline, Note) defined with
  `defineComponent` + Zod. The model may only compose these.
- `src/core.mjs` — verified deal data (2026-12-16, official pages), transparent
  scoring, intent routing (EN + 中文), and the Lang planner.
- `server.mjs` — static hosting + Monid proxy (`/api/monid/discover|inspect|run`).
  Discover/inspect are free on Monid; only `run` is billed per call.
- **Demo mode (default):** a local planner emits the same OpenUI Lang a model
  emits through OpenUI Gateway, so the app runs with zero keys. Set
  `THESYS_API_KEY` (free plan: 3,000 calls/mo) to route generation through the
  Gateway with the library-generated system prompt (`library.prompt(...)`).
- **Monid:** set `MONID_API_KEY` (new accounts get $10 credits via the Burn The
  Chat form). Without a key the UI says so honestly — no fake live data.

## Run it

```bash
npm install
npm test          # planner output validated by the real OpenUI parser
npm run build
MONID_API_KEY=... npm run preview   # http://localhost:8787
# or: npm run dev  (vite, proxies /api to :8787)
```

## Data honesty

Deal data was verified against official pages on 2026-12-16 (burnthechat.com,
docs.qoder.cn, qixiangai.com.cn, starfieldlabs.ai, logicpot.com). Headline
upside is the prize, not expected value; effort is honest hours to a
submittable entry. Re-verify before investing hours — deadlines move.

## Sources

- OpenUI: https://www.openui.com/docs/gateway/generate-openui-lang
- Monid API: https://monid.ai/docs/guide/quickstart-api
- Burn The Chat: https://www.burnthechat.com/
