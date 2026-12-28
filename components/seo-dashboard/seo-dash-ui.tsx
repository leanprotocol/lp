/**
 * Server-rendered UI for /seo-dashboard: KPI tiles, SVG charts and tables.
 * No client JS - everything renders on the server from live GSC data.
 */

import type { GscRow } from "@/lib/seo-dashboard-gsc";

const INK = "#1F302B";
const MUTED = "#5a5f58";
const BORDER = "#E3DACB";
const GOLD = "#C9A34C";
const SAGE = "#D7E3C2";

export function fmt(n: number): string {
  return n.toLocaleString("en-IN");
}

function pctChange(now: number, before: number): number | null {
  if (!before) return null;
  return Math.round((100 * (now - before)) / before);
}

function Chip({ pct, goodWhenUp }: { pct: number | null; goodWhenUp: boolean }) {
  if (pct === null) return null;
  const up = pct >= 0;
  const good = Math.abs(pct) < 2 ? null : goodWhenUp ? up : !up;
  const color = good === null ? MUTED : good ? "#3d7a46" : "#C85A42";
  return (
    <span
      className="ml-2 rounded-full px-2 py-0.5 text-xs font-bold"
      style={{ color, backgroundColor: color + "1f" }}
    >
      {(up ? "+" : "") + pct}% wk/wk
    </span>
  );
}

export function KpiCards({ daily, totals }: { daily: GscRow[]; totals: GscRow | null }) {
  const rows = daily.map((r) => ({
    clicks: r.clicks,
    imps: r.impressions,
    pos: r.position,
  }));
  const cur = rows.slice(-7);
  const prev = rows.slice(-14, -7);
  const sum = (a: typeof rows, k: "clicks" | "imps") => a.reduce((s, r) => s + r[k], 0);
  const wpos = (a: typeof rows) =>
    a.reduce((s, r) => s + r.pos * r.imps, 0) / Math.max(sum(a, "imps"), 1);
  const ctrOf = (a: typeof rows) => (100 * sum(a, "clicks")) / Math.max(sum(a, "imps"), 1);

  const cards = [
    {
      label: "Clicks",
      value: totals ? fmt(totals.clicks) : "—",
      chip: <Chip pct={pctChange(sum(cur, "clicks"), sum(prev, "clicks"))} goodWhenUp={true} />,
      sub: "Last 28 days",
    },
    {
      label: "Impressions",
      value: totals ? fmt(totals.impressions) : "—",
      chip: <Chip pct={pctChange(sum(cur, "imps"), sum(prev, "imps"))} goodWhenUp={true} />,
      sub: "Last 28 days",
    },
    {
      label: "CTR",
      value: totals ? (100 * totals.ctr).toFixed(1) + "%" : "—",
      chip: <Chip pct={pctChange(ctrOf(cur), ctrOf(prev))} goodWhenUp={true} />,
      sub: "Clicks ÷ impressions",
    },
    {
      label: "Avg position",
      value: totals ? totals.position.toFixed(1) : "—",
      chip: <Chip pct={pctChange(wpos(cur), wpos(prev))} goodWhenUp={false} />,
      sub: "Lower is better",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border bg-white p-5" style={{ borderColor: BORDER }}>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: MUTED }}>
            {c.label}
          </p>
          <p className="mt-1 font-serif text-3xl" style={{ color: INK }}>
            {c.value}
            {c.chip}
          </p>
          <p className="mt-1 text-xs" style={{ color: MUTED }}>
            {c.sub} · chip: last 7 finalized days vs the 7 before
          </p>
        </div>
      ))}
    </div>
  );
}

export function DailyChart({
  daily,
  metric,
  title,
}: {
  daily: GscRow[];
  metric: "clicks" | "impressions";
  title: string;
}) {
  const W = 640;
  const H = 230;
  const padL = 46;
  const padB = 24;
  const padT = 10;
  const rows = daily.map((r) => ({
    date: (r.keys && r.keys[0]) || "",
    v: metric === "clicks" ? r.clicks : r.impressions,
  }));
  const maxV = Math.max(...rows.map((r) => r.v), 1);
  const x = (i: number) => padL + (i * (W - padL - 10)) / Math.max(rows.length - 1, 1);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / maxV);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(maxV * f));
  const barW = Math.max(2, (W - padL - 10) / rows.length - 3);
  const line = rows.map((r, i) => (i === 0 ? "M" : "L") + x(i).toFixed(1) + "," + y(r.v).toFixed(1)).join(" ");
  const area = line + ` L${x(rows.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  const short = (d: string) => {
    const p = d.split("-");
    return p.length === 3 ? `${+p[2]}/${+p[1]}` : d;
  };
  const labelEvery = Math.ceil(rows.length / 6);

  return (
    <div className="rounded-2xl border bg-white p-5" style={{ borderColor: BORDER }}>
      <h2 className="font-serif text-xl" style={{ color: INK }}>
        {title}
      </h2>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Chart of daily ${metric} over the last 28 days`}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W - 10} y1={y(t)} y2={y(t)} stroke={INK} strokeOpacity="0.08" />
            <text x={padL - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill={MUTED}>
              {t >= 1000 ? (t / 1000).toFixed(1) + "k" : t}
            </text>
          </g>
        ))}
        {metric === "impressions" ? (
          <>
            <path d={area} fill={GOLD} opacity="0.16" />
            <path d={line} fill="none" stroke={GOLD} strokeWidth="2.5" />
          </>
        ) : (
          rows.map((r, i) => (
            <rect
              key={i}
              x={x(i) - barW / 2}
              width={barW}
              y={y(r.v)}
              height={y(0) - y(r.v)}
              fill={INK}
              opacity="0.85"
            />
          ))
        )}
        {rows.map((r, i) =>
          i % labelEvery === 0 ? (
            <text key={r.date} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill={MUTED}>
              {short(r.date)}
            </text>
          ) : null
        )}
      </svg>
    </div>
  );
}

export function WeekTable({ daily }: { daily: GscRow[] }) {
  const rows = [...daily].reverse().map((r) => ({
    date: (r.keys && r.keys[0]) || "",
    clicks: r.clicks,
    imps: r.impressions,
    pos: r.position,
  }));
  const weeks: {
    label: string;
    days: number;
    clicks: number;
    imps: number;
    ctr: number;
    pos: number;
  }[] = [];
  for (let i = 0; i < rows.length; i += 7) {
    const block = rows.slice(i, i + 7);
    const clicks = block.reduce((s, r) => s + r.clicks, 0);
    const imps = block.reduce((s, r) => s + r.imps, 0);
    const pos = block.reduce((s, r) => s + r.pos * r.imps, 0) / Math.max(imps, 1);
    weeks.push({
      label: `${block[block.length - 1].date} → ${block[0].date}` + (block.length < 7 ? " (partial)" : ""),
      days: block.length,
      clicks,
      imps,
      ctr: imps ? (100 * clicks) / imps : 0,
      pos,
    });
  }
  return (
    <DataCard title="Week by week" note="Rolling 7-day blocks from the newest finalized day. Position is impression-weighted.">
      <table className="w-full text-sm">
        <thead>
          <Tr>
            <Th left>Week</Th>
            <Th>Clicks</Th>
            <Th>Impressions</Th>
            <Th>CTR</Th>
            <Th>Position</Th>
          </Tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <Tr key={w.label}>
              <Td left mono>
                {w.label}
              </Td>
              <Td>{fmt(w.clicks)}</Td>
              <Td>{fmt(w.imps)}</Td>
              <Td>{w.ctr.toFixed(1)}%</Td>
              <Td>{w.pos.toFixed(1)}</Td>
            </Tr>
          ))}
        </tbody>
      </table>
    </DataCard>
  );
}

export function RowsTable({
  rows,
  keyLabel,
  title,
  note,
  stripOrigin,
}: {
  rows: GscRow[];
  keyLabel: string;
  title: string;
  note: string;
  stripOrigin?: boolean;
}) {
  return (
    <DataCard title={title} note={note}>
      <table className="w-full text-sm">
        <thead>
          <Tr>
            <Th left>{keyLabel}</Th>
            <Th>Clicks</Th>
            <Th>Impressions</Th>
            <Th>CTR</Th>
            <Th>Position</Th>
          </Tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const k = (r.keys && r.keys[0]) || "";
            const shown = stripOrigin ? k.replace("https://www.leanprotocol.in", "") || "/" : k;
            return (
              <Tr key={k}>
                <Td left breakAll>
                  {shown}
                </Td>
                <Td>{fmt(r.clicks)}</Td>
                <Td>{fmt(r.impressions)}</Td>
                <Td>{(100 * r.ctr).toFixed(1)}%</Td>
                <Td>{r.position.toFixed(1)}</Td>
              </Tr>
            );
          })}
        </tbody>
      </table>
    </DataCard>
  );
}

export function DayTable({ daily }: { daily: GscRow[] }) {
  const rows = [...daily].reverse();
  return (
    <DataCard title="Day by day" note="Every finalized day in the window, newest first.">
      <div className="max-h-80 overflow-y-auto">
        <table className="w-full text-sm">
          <thead>
            <Tr>
              <Th left>Date</Th>
              <Th>Clicks</Th>
              <Th>Impressions</Th>
              <Th>CTR</Th>
              <Th>Position</Th>
            </Tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const d = (r.keys && r.keys[0]) || "";
              return (
                <Tr key={d}>
                  <Td left mono>
                    {d}
                  </Td>
                  <Td>{fmt(r.clicks)}</Td>
                  <Td>{fmt(r.impressions)}</Td>
                  <Td>{(100 * r.ctr).toFixed(1)}%</Td>
                  <Td>{r.position.toFixed(1)}</Td>
                </Tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </DataCard>
  );
}

export function DataCard({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5" style={{ borderColor: BORDER }}>
      <h2 className="font-serif text-xl" style={{ color: INK }}>
        {title}
      </h2>
      <p className="mb-3 mt-1 text-xs" style={{ color: MUTED }}>
        {note}
      </p>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

function Tr({ children }: { children: React.ReactNode }) {
  return <tr className="border-b last:border-b-0" style={{ borderColor: "#EFE8DB" }}>{children}</tr>;
}

function Th({ children, left }: { children: React.ReactNode; left?: boolean }) {
  return (
    <th
      className={(left ? "text-left" : "text-right") + " px-2 py-2 text-xs font-bold uppercase tracking-wider"}
      style={{ color: MUTED }}
    >
      {children}
    </th>
  );
}

function Td({
  children,
  left,
  mono,
  breakAll,
}: {
  children: React.ReactNode;
  left?: boolean;
  mono?: boolean;
  breakAll?: boolean;
}) {
  return (
    <td
      className={
        (left ? "text-left" : "text-right tabular-nums") +
        (mono ? " font-mono text-xs" : "") +
        (breakAll ? " break-all" : "") +
        " px-2 py-2"
      }
      style={{ color: left ? INK : MUTED }}
    >
      {children}
    </td>
  );
}

export function LegendStrip() {
  return (
    <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
      <span className="mr-1 inline-block h-2 w-4 rounded-sm align-middle" style={{ backgroundColor: SAGE }} />
      Data is fetched live from the Google Search Console API on every page load. Google finalizes
      search data about 2 days behind, so the window ends 2 days ago — the same freshness Search
      Console itself shows.
    </p>
  );
}
