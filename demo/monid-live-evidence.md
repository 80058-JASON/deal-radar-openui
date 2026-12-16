# Monid live pipeline evidence (2026-12-16)

Real calls with Jia's Monid key (server-side only, never committed):

- discover "free web search" -> 200, 5 endpoints, top tinyfish /free/search $0
- inspect tinyfish /free/search -> 200, price $0 PER_CALL, schema read before running
- run tinyfish /free/search -> COMPLETED, runId 01M9YNNQHTWX2E652YJHA64PH2, cost $0, 10 live news results
- run crawl4ai /google/news -> COMPLETED, runId 01M9YNNVVWR88RDGER77XXE96Z, cost $0.00012 (120 micro-dollars)
- Through the app server proxy (npm run preview): /api/health monid=true,
  discover/inspect/run all 200, run COMPLETED runId 01M9YNPXKPHMNAP88N0BT55DVT, cost $0
- Total Monid spend for verification: $0.00012 of the $1 balance. $10 partner credit still pending.

OpenUI/Thesys key: api.thesys.dev /v1/models and /v1/conversations return 200 (key valid),
but chat completion returns 429 insufficient_balance (needs credits or BYOK).
Generation therefore stays on the local planner emitting the same OpenUI Lang;
no payment made. $100 OpenUI credits arrive only if accepted in top 150.
- Demo video Monid segment re-recorded 2026-12-16: real browser click on Live Monid refresh,
  status line "Monid live OK — tinyfish /free/search COMPLETED, 10 results, cost $0" on screen,
  followed by live result cards. Final video 62.2s, 1280x720, captions burned in.
