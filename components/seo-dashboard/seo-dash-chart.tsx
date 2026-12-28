"use client";

import { useState } from "react";

const INK = "#1F302B";
const MUTED = "#5a5f58";
const BORDER = "#E3DACB";
const GOLD = "#C9A34C";

type Row = {
  keys?: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

const W = 640;
const H = 230;
const padL = 46;
const padB = 24;
const padT = 10;

function fmtNum(n: number): string {
  return n.toLocaleString("en-IN");
}

function longDate(d: string): string {
  const p = d.split("-");
  if (p.length !== 3) return d;
  return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function DailyChart({
  daily,
  metric,
  title,
}: {
  daily: Row[];
  metric: "clicks" | "impressions";
  title: string;
}) {
  const [idx, setIdx] = useState<number | null>(null);

  const rows = daily.map((r) => ({
    date: (r.keys && r.keys[0]) || "",
    clicks: r.clicks,
    impressions: r.impressions,
    v: metric === "clicks" ? r.clicks : r.impressions,
  }));
  const maxV = Math.max(...rows.map((r) => r.v), 1);
  const x = (i: number) => padL + (i * (W - padL - 10)) / Math.max(rows.length - 1, 1);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / maxV);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(maxV * f));
  const barW = Math.max(2, (W - padL - 10) / rows.length - 3);
  const line = rows
    .map((r, i) => (i === 0 ? "M" : "L") + x(i).toFixed(1) + "," + y(r.v).toFixed(1))
    .join(" ");
  const area = line + ` L${x(rows.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  const short = (d: string) => {
    const p = d.split("-");
    return p.length === 3 ? `${+p[2]}/${+p[1]}` : d;
  };
  const labelEvery = Math.ceil(rows.length / 6);

  function locate(clientX: number, el: SVGSVGElement) {
    if (rows.length === 0) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const fx = ((clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < rows.length; i++) {
      const d = Math.abs(x(i) - fx);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    setIdx(best);
  }

  const active = idx !== null && idx >= 0 && idx < rows.length ? rows[idx] : null;
  const activeX = active && idx !== null ? x(idx) : 0;
  const tipLeftPct = Math.min(84, Math.max(10, (activeX / W) * 100));

  return (
    <div className="rounded-2xl border bg-white p-5" style={{ borderColor: BORDER }}>
      <h2 className="font-serif text-xl" style={{ color: INK }}>
        {title}
      </h2>
      <div className="relative mt-3">
        {active && (
          <div
            className="pointer-events-none absolute top-1 z-10 rounded-xl border bg-white px-3 py-2 shadow-md"
            style={{
              left: `${tipLeftPct}%`,
              transform: "translateX(-50%)",
              borderColor: BORDER,
            }}
          >
            <p className="whitespace-nowrap text-xs font-bold" style={{ color: INK }}>
              {longDate(active.date)}
            </p>
            <p className="whitespace-nowrap text-xs" style={{ color: MUTED }}>
              Impressions: <b style={{ color: GOLD }}>{fmtNum(active.impressions)}</b>
            </p>
            <p className="whitespace-nowrap text-xs" style={{ color: MUTED }}>
              Clicks: <b style={{ color: INK }}>{fmtNum(active.clicks)}</b>
            </p>
            <p className="whitespace-nowrap text-xs" style={{ color: MUTED }}>
              CTR:{" "}
              <b style={{ color: INK }}>
                {active.impressions > 0
                  ? ((active.clicks / active.impressions) * 100).toFixed(1)
                  : "0.0"}
                %
              </b>
            </p>
          </div>
        )}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full cursor-crosshair touch-none select-none"
          role="img"
          aria-label={`Chart of daily ${metric} over the last 28 days`}
          onMouseMove={(e) => locate(e.clientX, e.currentTarget)}
          onMouseLeave={() => setIdx(null)}
          onTouchStart={(e) => locate(e.touches[0].clientX, e.currentTarget)}
          onTouchMove={(e) => locate(e.touches[0].clientX, e.currentTarget)}
          onTouchEnd={() => setIdx(null)}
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
                opacity={idx === null || idx === i ? 0.85 : 0.35}
              />
            ))
          )}
          {active && idx !== null && (
            <g>
              <line
                x1={activeX}
                x2={activeX}
                y1={padT}
                y2={H - padB}
                stroke={INK}
                strokeOpacity="0.35"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeX}
                cy={y(active.v)}
                r="4.5"
                fill={metric === "impressions" ? GOLD : INK}
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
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
    </div>
  );
}
