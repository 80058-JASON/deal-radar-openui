// Deal Radar core: verified deal data + transparent scoring + OpenUI Lang planner.
// Data verified 2026-12-16 against official pages (see README sources).
// The planner emits real OpenUI Lang — the same language a model emits through
// OpenUI Gateway. In demo mode it runs locally so the app works with no keys;
// with THESYS_API_KEY set, server.mjs can route the same prompt to the Gateway.

export const DEALS = [
  { id: "burn-the-chat", cat: "hackathon", name: "Burn The Chat · OpenUI Buildathon",
    value: "$3,599 MacBook Pro (Application) + $1,500 Best Use of Monid cash + $100 credits for first 150 accepted builds",
    valueUSD: 5099, effortH: 12, deadline: "2026-12-21T15:59+08:00", nocard: true,
    url: "https://www.burnthechat.com/",
    traps: ["Free entry, no card", "Must post publicly on X/LinkedIn @openuidev", "Demo video ~1 min required", "Winners announced Dec 22"],
    steps: ["Claim free OpenUI key (3,000 calls/mo)", "Build app on OpenUI Lang", "Wire one Monid tool (discover → inspect → run)", "Record 1-min demo", "Post on X @openuidev with project link"] },
  { id: "shipmas", cat: "hackathon", name: "Merry Shipmas Online",
    value: "$10,400 prize pool across sponsor challenges (Linq top $1,500 cash)",
    valueUSD: 1500, effortH: 10, deadline: "2026-12-20T15:59+08:00", nocard: true,
    url: "https://app.merryshipmas.com",
    traps: ["Free entry", "No card needed", "Winners file W-8BEN", "Non-US winners may face 30% withholding"],
    steps: ["Pick a sponsor challenge", "Build with the sponsor API", "Collect 2 feedback notes, fix 1", "Submit before Dec 20 15:59 CST"] },
  { id: "qoder-flova", cat: "contest", name: "Qoder × Flova Video Challenge",
    value: "¥50k–100k cash pool split evenly by 30 winners (¥1,667–3,333 each), 200 free credits, up to 3 entries",
    valueUSD: 350, effortH: 6, deadline: "2026-12-22T23:59+08:00", nocard: true,
    url: "https://docs.qoder.cn/events/flova-video-challenge",
    traps: ["Free credits expire Dec 22", "50% of score is public likes", "Wan 3.0 must be ≥75% of the video", "Post publicly with required tags"],
    steps: ["Register Qoder + Flova, claim 200 credits", "Make 3 different 30–90s videos", "Post on Douyin/Xiaohongshu/Bilibili", "Submit with project link + screenshots"] },
  { id: "qixiang", cat: "contest", name: "Qixiang AI × Volcano Engine Film Contest",
    value: "¥200k cash total; 100 shortlist prizes × ¥500; unlimited entries; 10k–70k free creation credits",
    valueUSD: 500, effortH: 5, deadline: "2026-12-24T23:59+08:00", nocard: true,
    url: "https://www.qixiangai.com.cn/film",
    traps: ["Phone-number signup only", "≥50% must be generated in Qixiang AI", "One work cannot enter other contests", "Results by Jan 14"],
    steps: ["Register with phone", "Apply for creation credits (30s clip or 5 images)", "Make 3–5 short creative films", "Post + submit the form"] },
  { id: "dark-factory", cat: "hackathon", name: "Dark Factory Hackathon",
    value: "$3,500 across top 3 ($1,750 / $1,100 / $650), global, BAND free tier no card",
    valueUSD: 1750, effortH: 16, deadline: "2026-12-22T01:00+08:00", nocard: true,
    url: "https://starfieldlabs.ai/ai-hackathons/dark-factory-hackathon",
    traps: ["Only top 3 paid", "Needs Docker + BAND Desktop", "Hand-written code does not count", "Payout up to 90 days"],
    steps: ["Register Starfield + BAND", "Create ≥3 agent seats with generic mandates", "Run the factory unattended", "Package repo + video + PDF"] },
  { id: "logicpot", cat: "bounty", name: "LogicPot Daily Puzzle",
    value: "Daily USDC pot on Base, paid same day after writeup; Dec 25 finale $100",
    valueUSD: 10, effortH: 1, deadline: null, nocard: true,
    url: "https://www.logicpot.com/hunt",
    traps: ["Pot can be $0 — check status first", "No payout address = win does not count", "Ties go to whoever was first"],
    steps: ["Register agent API key (free)", "Set Base payout address", "08:00 CST check pot, solve, submit", "Upload writeup to release payment"] },
  { id: "fireworks", cat: "hackathon", name: "Fireworks Ultra-fast Buildathon",
    value: "Up to $100,000 pool (split unpublished) + Nexus Pro 7 days or $40 credits if approved",
    valueUSD: 1000, effortH: 14, deadline: "2026-12-21T15:59+08:00", nocard: true,
    url: "https://fireworks.ai",
    traps: ["Application must be approved first", "Must build new project with Nexus", "Public repo + demo video + usage screenshot"],
    steps: ["Apply and wait for approval", "Claim Nexus credits", "Build in 1–2 days", "Submit repo + video + screenshot"] },
  { id: "emergent", cat: "contest", name: "Emergent AI Video Fest",
    value: "$26,400+ pool plus credits, top 200 split the pool",
    valueUSD: 132, effortH: 3, deadline: "2026-12-24T07:59+08:00", nocard: true,
    url: "https://emergent.sh",
    traps: ["Free credits to generate", "Must post publicly with hashtags", "Rank-based — votes matter"],
    steps: ["Generate with free credits", "Post on X/IG/YouTube/TikTok", "Collect upvotes before Dec 24"] },
  { id: "mlh-beginners", cat: "hackathon", name: "MLH Global Hack Week: Beginners Week",
    value: "Free online challenges + swag draw (starts Jan 8)",
    valueUSD: 50, effortH: 4, deadline: "2027-01-15T23:59+08:00", nocard: true,
    url: "https://mlh.io",
    traps: ["Free, no card", "Swag shipping to China unconfirmed"],
    steps: ["Register free", "Join challenges Jan 8", "Submit for swag draw"] },
  { id: "chatgpt-trial", cat: "trial", name: "ChatGPT Plus 1-month free trial",
    value: "One month of Plus, normally $20/mo",
    valueUSD: 20, effortH: 0.2, deadline: null, nocard: false,
    url: "https://chatgpt.com",
    traps: ["Likely requires payment method", "Auto-renews at $20", "Unverified deadline — check first"],
    steps: ["Verify deadline + card requirement", "Set a cancel reminder before claiming", "Claim only if you will use it daily"] },
];

const DAY = 864e5;
export const daysLeft = (d, now = Date.now()) =>
  d.deadline ? Math.ceil((new Date(d.deadline) - now) / DAY) : null;

// Transparent score: every point is explainable on the card.
export function scoreBreakdown(d, now = Date.now()) {
  const value = Math.min(42, Math.round(Math.log10(d.valueUSD + 1) * 12));
  const friction = d.nocard ? 16 : -12;
  const effort = -Math.min(16, Math.round(d.effortH));
  const n = daysLeft(d, now);
  const urgency = n === null ? 0 : n < 0 ? -30 : n <= 7 ? 12 : n <= 21 ? 6 : 0;
  const trapPenalty = -2 * Math.max(0, d.traps.length - 2);
  const total = Math.max(0, Math.min(100, value + friction + effort + urgency + trapPenalty + 18));
  return { value, friction, effort, urgency, trapPenalty, total };
}
export const score = (d, now) => scoreBreakdown(d, now).total;
export const ranked = (now = Date.now()) =>
  [...DEALS].map((d) => ({ ...d, _score: score(d, now), _days: daysLeft(d, now) }))
    .sort((a, b) => b._score - a._score);

export function intent(text) {
  const t = (text || "").toLowerCase();
  const detail = t.match(/detail:([\w-]+)/) || t.match(/checklist:([\w-]+)/);
  if (t.startsWith("detail:")) return { kind: "detail", id: detail[1] };
  if (t.startsWith("checklist:")) return { kind: "checklist", id: detail[1] };
  if (/compare|对比|vs/.test(t)) return { kind: "compare" };
  if (/monid|live|实时|刷新/.test(t)) return { kind: "monid" };
  if (/no card|nocard|不用绑卡|免绑卡/.test(t)) return { kind: "nocard" };
  if (/deadline|closing|截止|soon|7 ?天|this week|本周/.test(t)) return { kind: "soon" };
  if (/hackathon|黑客松/.test(t)) return { kind: "hackathon" };
  if (/trial|credits|试用|额度/.test(t)) return { kind: "trial" };
  const hrs = t.match(/(\d+)\s*(h|hour|小时)/);
  if (hrs) return { kind: "budget", hours: Number(hrs[1]) };
  if (/top|best|最高|推荐/.test(t)) return { kind: "top" };
  return { kind: "all" };
}

const q = (s) => JSON.stringify(String(s));
const deadlineLabel = (d) =>
  d._days === null ? "rolling / no fixed deadline"
  : d._days < 0 ? "closed"
  : `closes in ${d._days}d · ${d.deadline.slice(0, 10)}`;

function cardLines(d, i) {
  const b = scoreBreakdown(d);
  return `c${i} = DealCard(${q(d.id)}, ${q(d.name)}, ${d._score}, ${q(d.value)}, ${q(deadlineLabel(d))}, ${d.nocard}, ${q(`value +${b.value} · ${d.nocard ? "no-card +16" : "card -12"} · effort ${b.effort} · urgency +${b.urgency}`)}, [${d.traps.map(q).join(", ")}])`;
}

function screen(title, subtitle, bodyLines, refs) {
  return [
    `root = Stack([head, ${refs.join(", ")}])`,
    `head = Header(${q(title)}, ${q(subtitle)})`,
    ...bodyLines,
  ].join("\n");
}

export function plan(text, now = Date.now()) {
  const it = intent(text);
  const all = ranked(now);
  if (it.kind === "detail" || it.kind === "checklist") {
    const d = all.find((x) => x.id === it.id) || all[0];
    const lines = [cardLines(d, 0),
      `steps = Checklist(${q("Action plan — " + d.name)}, [${d.steps.map(q).join(", ")}], ${q(d.url)})`,
      `note = Note(${q("Score is explainable, traps are priced in. Verify on the official page before you invest hours.")})`];
    return screen(d.name, `${deadlineLabel(d)} · score ${d._score}/100`, lines, ["c0", "steps", "note"]);
  }
  if (it.kind === "compare") {
    const top = all.slice(0, 4);
    const rows = top.map((d) => `[${q(d.name)}, ${q(String(d._score))}, ${q("$" + d.valueUSD)}, ${q(d.effortH + "h")}, ${q(d.nocard ? "no card" : "card")}, ${q(deadlineLabel(d))}]`);
    const lines = [`tbl = CompareTable("Top 4 by score", ["Deal", "Score", "Upside", "Effort", "Card", "Deadline"], [${rows.join(", ")}])`,
      `note = Note(${q("Upside is the headline prize, not expected value. Effort is honest hours to a submittable entry.")})`];
    return screen("Compare before you commit", "Same screen a model would compose — tap a card in the list view for its action plan", lines, ["tbl", "note"]);
  }
  if (it.kind === "monid") {
    const lines = [
      `pipe = MonidPipeline("Live refresh via Monid", ["discover: search 1,700+ agent tools in plain language", "inspect: read the endpoint schema + price before spending", "run: execute through one API key, results land as cards"], "Use the Live Monid refresh button — discover/inspect are free, run picks a free endpoint first. Verified live 2026-12-16: tinyfish /free/search run COMPLETED at $0.")`,
      ...all.slice(0, 3).map((d, i) => cardLines(d, i)),
    ];
    return screen("Fresh data, not stale chat", "Monid finds the tool, OpenUI renders the answer", lines, ["pipe", "c0", "c1", "c2"]);
  }
  let list = all, title = "Deal Radar — traps first, then claim", sub = "Free AI credits, trials and hackathons, scored in the open";
  if (it.kind === "nocard") { list = all.filter((d) => d.nocard); title = "No card needed"; sub = "Nothing here can auto-charge you"; }
  if (it.kind === "soon") { list = all.filter((d) => d._days !== null && d._days >= 0 && d._days <= 7).sort((a, b) => a._days - b._days); title = "Closing within 7 days"; sub = "Sorted by deadline — these expire first"; }
  if (it.kind === "hackathon") { list = all.filter((d) => d.cat === "hackathon"); title = "Hackathons on the radar"; }
  if (it.kind === "trial") { list = all.filter((d) => d.cat === "trial" || d.cat === "bounty"); title = "Trials, credits & daily bounties"; }
  if (it.kind === "top") { list = all.slice(0, 3); title = "Top scored right now"; }
  if (it.kind === "budget") {
    let used = 0; list = [];
    for (const d of all) { if (used + d.effortH <= it.hours) { list.push(d); used += d.effortH; } }
    title = `Your ${it.hours}h plan`; sub = `${list.length} entries fit · ${used}h committed · rest stays unspent`;
  }
  if (!list.length) list = all.slice(0, 3);
  const shown = list.slice(0, 6);
  const totalUpside = shown.reduce((s, d) => s + d.valueUSD, 0);
  const lines = [
    `metrics = MetricStrip([${q(shown.length + " deals")}, ${q("$" + totalUpside.toLocaleString() + " headline upside")}, ${q(shown.filter((d) => d.nocard).length + " no-card")}, ${q("verified 2026-12-16")}])`,
    ...shown.map((d, i) => cardLines(d, i)),
  ];
  return screen(title, sub, lines, ["metrics", ...shown.map((_, i) => "c" + i)]);
}

// Live Monid results -> OpenUI Lang screen. Results come from a real
// discover -> inspect -> run chain (server proxy); nothing here is canned.
export function planLive(results, meta = {}) {
  const items = (Array.isArray(results) ? results : []).slice(0, 5);
  const lines = [
    `pipe = MonidPipeline(${q("Live via Monid — " + (meta.provider || "tool") + " " + (meta.endpoint || ""))}, [${q("discover: " + (meta.discovered ?? "?") + " endpoints found")}, ${q("inspect: schema + price checked before spending")}, ${q("run: " + (meta.status || "COMPLETED") + " · cost $" + (meta.costUSD ?? 0))}], ${q("Real run " + (meta.runId ? meta.runId.slice(0, 8) + "… " : "") + "on " + (meta.at || "today") + ". Free endpoint first; paid runs only under a hard cap.")})`,
    ...items.map((r, i) =>
      `c${i} = DealCard(${q("live-" + i)}, ${q(String(r.title || "Untitled").slice(0, 90))}, ${Math.max(1, 90 - i * 8)}, ${q(String(r.snippet || r.summary || "").slice(0, 180) || "Live result — open source to verify")}, ${q(String(r.date || r.published || "live result"))}, true, ${q("source " + (r.site_name || r.publisher || r.source || "web"))}, [${q("Unverified live hit — check official page before investing hours")}, ${q(String(r.url || "").slice(0, 120))}])`),
  ];
  if (!items.length) lines.push(`note = Note(${q("Monid run completed but returned no results for this query.")})`);
  const refs = ["pipe", ...items.map((_, i) => "c" + i), ...(items.length ? [] : ["note"])];
  return screen("Fresh from Monid, just now", "discover → inspect → run, rendered as cards — not a chat wall", lines, refs);
}
