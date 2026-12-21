// components/assessment/flow-graph.ts
// The steps of the /assessment flowchart and how they connect, shared by the
// desktop chart (assessment-flow.tsx) and the phone chart
// (assessment-flow-phone.tsx) for tap-to-trace.

export type FlowKey = "test" | "panel" | "history" | "life" | "doctor" | "coach" | "diet" | "root" | "plan";

export const FLOW_EDGES: Array<[FlowKey, FlowKey]> = [
  ["test", "panel"], ["test", "history"], ["test", "life"],
  ["panel", "doctor"], ["history", "coach"], ["life", "diet"],
  ["doctor", "root"], ["coach", "root"], ["diet", "root"],
  ["root", "plan"],
];

/* Every step upstream and downstream of k, k included. */
export function linked(k: FlowKey): Set<FlowKey> {
  const on = new Set<FlowKey>([k]);
  for (const dir of [0, 1] as const) {
    const q: FlowKey[] = [k];
    while (q.length) {
      const cur = q.shift()!;
      for (const e of FLOW_EDGES) {
        const from = e[dir];
        const to = e[1 - dir];
        if (from === cur && !on.has(to)) {
          on.add(to);
          q.push(to);
        }
      }
    }
  }
  return on;
}
