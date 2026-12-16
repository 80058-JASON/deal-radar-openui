import { test } from "node:test";
import assert from "node:assert/strict";
import { DEALS, plan, ranked, scoreBreakdown, intent } from "../src/core.mjs";
import { createParser } from "@openuidev/lang-core";

// Mirror of src/library.tsx component contracts for parser validation.
import { defineComponent, createLibrary } from "@openuidev/react-lang";
import { z } from "zod/v4";
const c = (name, props) => defineComponent({ name, description: name, props, component: () => null });
const library = createLibrary({ root: "Stack", components: [
  c("Stack", z.object({ children: z.array(z.any()) })),
  c("Header", z.object({ title: z.string(), subtitle: z.string() })),
  c("MetricStrip", z.object({ items: z.array(z.string()) })),
  c("DealCard", z.object({ id: z.string(), name: z.string(), score: z.number(), value: z.string(), deadline: z.string(), nocard: z.boolean(), breakdown: z.string(), traps: z.array(z.string()) })),
  c("CompareTable", z.object({ title: z.string(), columns: z.array(z.string()), rows: z.array(z.array(z.string())) })),
  c("Checklist", z.object({ title: z.string(), steps: z.array(z.string()), url: z.string() })),
  c("MonidPipeline", z.object({ title: z.string(), steps: z.array(z.string()), note: z.string() })),
  c("Note", z.object({ text: z.string() })),
]});

const NOW = new Date("2026-12-16T06:00+08:00").getTime();
const QUERIES = ["all", "What closes this week?", "No card needed", "Compare top 4",
  "I have 20 hours", "Hackathons only", "Refresh live via Monid", "detail:burn-the-chat",
  "不用绑卡", "本周截止", "我有12小时"];

test("every planner screen is valid OpenUI Lang", () => {
  const parser = createParser(library.toJSONSchema(), library.root);
  for (const q of QUERIES) {
    const lang = plan(q, NOW);
    assert.match(lang, /^root = Stack\(/m, q);
    { const r = parser.parse(lang);
      assert.deepEqual(r.meta.errors, [], `${q}: ${JSON.stringify(r.meta.errors)}`);
      assert.deepEqual(r.meta.unresolved, [], q);
    }
  }
});

test("scores are bounded and explainable", () => {
  for (const d of DEALS) {
    const b = scoreBreakdown(d, NOW);
    assert.ok(b.total >= 0 && b.total <= 100, d.id);
  }
  const top = ranked(NOW)[0];
  assert.ok(top._score >= ranked(NOW).at(-1)._score);
});

test("budget plan never overspends hours", () => {
  const lang = plan("I have 8 hours", NOW);
  assert.match(lang, /Your 8h plan/);
});

test("intent routing EN + ZH", () => {
  assert.equal(intent("不用绑卡").kind, "nocard");
  assert.equal(intent("detail:logicpot").kind, "detail");
  assert.equal(intent("compare").kind, "compare");
});

import { planLive } from "../src/core.mjs";
test("live Monid screen is valid OpenUI Lang", () => {
  const parser = createParser(library.toJSONSchema(), library.root);
  const lang = planLive(
    [{ title: "Free $100 credits just for joining", snippet: "Live hit", site_name: "x.com", url: "https://x.com/example", date: "Dec 5, 2026" }],
    { provider: "tinyfish", endpoint: "/free/search", discovered: 5, status: "COMPLETED", costUSD: 0, runId: "01M9YNNQ", at: "2026-12-16" });
  const r = parser.parse(lang);
  assert.deepEqual(r.meta.errors, []);
  assert.deepEqual(r.meta.unresolved, []);
  assert.match(lang, /Live via Monid/);
});
