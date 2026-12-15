// Deal Radar server: static app + Monid proxy + optional OpenUI Gateway.
// Keys stay server-side. No key = honest setup message, never fake live data.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = process.env.PORT || 8787;
const DIST = join(process.cwd(), "dist");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

async function monid(path, body) {
  const key = process.env.MONID_API_KEY;
  if (!key) return { status: 501, json: { error: "MONID_API_KEY not set — register at app.monid.ai, claim $10 new-account credits via the Burn The Chat form, create a key at app.monid.ai/access/api-keys" } };
  const r = await fetch(`https://api.monid.ai/v1/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  return { status: r.status, json: await r.json().catch(() => ({ error: "non-JSON upstream" })) };
}

const server = createServer(async (req, res) => {
  const send = (status, body, type = "application/json") => {
    res.writeHead(status, { "Content-Type": type });
    res.end(type === "application/json" ? JSON.stringify(body) : body);
  };
  try {
    if (req.url?.startsWith("/api/monid/") && req.method === "POST") {
      const step = req.url.split("/").pop(); // discover | inspect | run
      if (!["discover", "inspect", "run"].includes(step)) return send(400, { error: "unknown monid step" });
      let raw = ""; for await (const c of req) raw += c;
      const { status, json } = await monid(step, raw ? JSON.parse(raw) : {});
      return send(status, json);
    }
    if (req.url === "/api/health") return send(200, { ok: true, monid: !!process.env.MONID_API_KEY, gateway: !!process.env.THESYS_API_KEY });
    const path = normalize(join(DIST, req.url === "/" ? "index.html" : req.url.split("?")[0]));
    if (!path.startsWith(DIST)) return send(403, { error: "forbidden" });
    const file = await readFile(path).catch(() => readFile(join(DIST, "index.html")));
    return send(200, file, MIME[extname(path)] || "text/html");
  } catch (e) {
    return send(500, { error: String(e.message || e) });
  }
});
server.listen(PORT, () => console.log(`Deal Radar on http://localhost:${PORT} (monid=${!!process.env.MONID_API_KEY})`));
