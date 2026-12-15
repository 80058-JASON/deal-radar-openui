import { defineComponent, createLibrary, useRenderNode, useTriggerAction } from "@openuidev/react-lang";
import { z } from "zod/v4";

// The component library is the contract: the model (or the local planner in
// demo mode) may only compose these screens. No invented markup, ever.

const Stack = defineComponent({
  name: "Stack",
  description: "Vertical stack of screen sections",
  props: z.object({ children: z.array(z.any()) }),
  component: ({ props }) => {
    const render = useRenderNode();
    return <div className="stack">{(props.children as unknown[]).map((c, i) => <div key={i}>{render(c)}</div>)}</div>;
  },
});

const Header = defineComponent({
  name: "Header",
  description: "Screen title and subtitle",
  props: z.object({ title: z.string(), subtitle: z.string() }),
  component: ({ props }) => (
    <header className="screen-head">
      <h2>{props.title}</h2>
      <p>{props.subtitle}</p>
    </header>
  ),
});

const MetricStrip = defineComponent({
  name: "MetricStrip",
  description: "Row of headline metrics",
  props: z.object({ items: z.array(z.string()) }),
  component: ({ props }) => (
    <div className="metrics">{props.items.map((m, i) => <span key={i} className="metric">{m}</span>)}</div>
  ),
});

const DealCard = defineComponent({
  name: "DealCard",
  description: "One scored deal with traps and tap actions",
  props: z.object({
    id: z.string(), name: z.string(), score: z.number(), value: z.string(),
    deadline: z.string(), nocard: z.boolean(), breakdown: z.string(),
    traps: z.array(z.string()),
  }),
  component: ({ props }) => {
    const trigger = useTriggerAction();
    const tone = props.score >= 75 ? "hot" : props.score >= 55 ? "warm" : "cool";
    return (
      <article className={`card ${tone}`}>
        <div className="card-top">
          <div className="score" aria-label={`score ${props.score} of 100`}>{props.score}</div>
          <div className="card-main">
            <h3>{props.name}</h3>
            <p className="value">{props.value}</p>
            <p className="meta">
              <span className="deadline">{props.deadline}</span>
              <span className={props.nocard ? "badge ok" : "badge warn"}>{props.nocard ? "no card" : "card likely"}</span>
            </p>
            <p className="breakdown">{props.breakdown}</p>
            <ul className="traps">{props.traps.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        </div>
        <div className="card-actions">
          <button onClick={() => trigger(`detail:${props.id}`)}>Action plan</button>
          <button className="ghost" onClick={() => trigger("compare")}>Compare top 4</button>
        </div>
      </article>
    );
  },
});

const CompareTable = defineComponent({
  name: "CompareTable",
  description: "Comparison table of deals",
  props: z.object({ title: z.string(), columns: z.array(z.string()), rows: z.array(z.array(z.string())) }),
  component: ({ props }) => (
    <section className="panel">
      <h3>{props.title}</h3>
      <div className="table-wrap"><table>
        <thead><tr>{props.columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>{props.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table></div>
    </section>
  ),
});

const Checklist = defineComponent({
  name: "Checklist",
  description: "Step-by-step action plan with official link",
  props: z.object({ title: z.string(), steps: z.array(z.string()), url: z.string() }),
  component: ({ props }) => (
    <section className="panel">
      <h3>{props.title}</h3>
      <ol className="steps">{props.steps.map((s, i) => <li key={i}><label><input type="checkbox" /> {s}</label></li>)}</ol>
      <a className="official" href={props.url} target="_blank" rel="noreferrer">Official page ↗</a>
    </section>
  ),
});

const MonidPipeline = defineComponent({
  name: "MonidPipeline",
  description: "How live data flows through Monid discover/inspect/run",
  props: z.object({ title: z.string(), steps: z.array(z.string()), note: z.string() }),
  component: ({ props }) => (
    <section className="panel monid">
      <h3>{props.title}</h3>
      <ol className="steps">{props.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      <p className="note">{props.note}</p>
    </section>
  ),
});

const Note = defineComponent({
  name: "Note",
  description: "Honesty footnote",
  props: z.object({ text: z.string() }),
  component: ({ props }) => <p className="note">{props.text}</p>,
});

export const library = createLibrary({
  root: "Stack",
  components: [Stack, Header, MetricStrip, DealCard, CompareTable, Checklist, MonidPipeline, Note],
});
