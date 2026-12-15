import { useEffect, useRef, useState } from "react";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./library";
import { plan } from "./core.mjs";

const CHIPS = [
  "What closes this week?",
  "No card needed",
  "Compare top 4",
  "I have 20 hours",
  "Hackathons only",
  "Refresh live via Monid",
];

type Msg = { role: "user" | "screen"; text: string };

export default function App() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "screen", text: plan("all") }]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [monid, setMonid] = useState<string>("");
  const timer = useRef<number | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    const lang = plan(q);
    const lines = lang.split("\n");
    setMsgs((m) => [...m, { role: "user", text: q }, { role: "screen", text: lines[0] }]);
    setStreaming(true);
    let i = 1;
    if (timer.current) window.clearInterval(timer.current);
    // Stream the OpenUI Lang line by line — the renderer draws each
    // component as its statement arrives, exactly like Gateway streaming.
    timer.current = window.setInterval(() => {
      i += 1;
      setMsgs((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "screen", text: lines.slice(0, i).join("\n") };
        return copy;
      });
      if (i >= lines.length) {
        if (timer.current) window.clearInterval(timer.current);
        setStreaming(false);
      }
    }, 90);
  }

  async function monidRefresh() {
    setMonid("Discovering tools on Monid…");
    try {
      const r = await fetch("/api/monid/discover", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "web search AI news hackathons" }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
      const items = data.results || data.endpoints || data.data || [];
      setMonid(`Monid discover OK — ${Array.isArray(items) ? items.length : "?"} endpoints found. Next: inspect schema + price, then run.`);
    } catch (e) {
      setMonid(`Monid not connected yet (${(e as Error).message}). Set MONID_API_KEY on the server — new accounts get $10 credits via the Burn The Chat form. Discover/inspect are free; only run is billed.`);
    }
    ask("Refresh live via Monid");
  }

  const lastLang = [...msgs].reverse().find((m) => m.role === "screen")?.text || "";

  return (
    <div className="app">
      <header className="top">
        <div className="brand">🐑 Deal Radar <span>OpenUI edition</span></div>
        <p>Ask once. Get the right screen — scored deals, traps priced in, tap to act. No wall of chat text.</p>
        <div className="top-actions">
          <button onClick={monidRefresh}>Live Monid refresh</button>
          <button className="ghost" onClick={() => setShowLang((s) => !s)}>{showLang ? "Hide" : "Show"} OpenUI Lang</button>
        </div>
        {monid && <p className="monid-status" role="status">{monid}</p>}
      </header>

      <main>
        {msgs.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="user-bubble">{m.text}</div>
          ) : (
            <div key={i} className="screen">
              <Renderer
                response={m.text}
                library={library}
                isStreaming={streaming && i === msgs.length - 1}
                onAction={(event: unknown) => {
                  const s = JSON.stringify(event);
                  const hit = s.match(/(detail:[\w-]+|compare)/);
                  if (hit) ask(hit[1]);
                }}
                onError={(errs: unknown[]) => { if (errs.length) console.warn("OpenUI parse", errs); }}
              />
            </div>
          ),
        )}
        <div ref={bottom} />
      </main>

      {showLang && <pre className="lang" aria-label="Generated OpenUI Lang">{lastLang}</pre>}

      <footer>
        <div className="chips">
          {CHIPS.map((c) => <button key={c} onClick={() => ask(c)}>{c}</button>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(input); setInput(""); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="Try: no card · closing this week · I have 12 hours · compare" aria-label="Ask Deal Radar" />
          <button type="submit">Ask</button>
        </form>
        <p className="foot">Demo mode: a local planner emits the same OpenUI Lang a model emits via OpenUI Gateway (3,000 free calls/mo). Data verified 2026-12-16 on official pages.</p>
      </footer>
    </div>
  );
}
