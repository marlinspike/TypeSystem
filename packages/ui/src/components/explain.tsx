import { useEffect, useState, type ReactNode } from "react";
import type { Explanation, Finding, ProvenanceRef } from "@typesys/core";
import { humanize, relativeTime } from "../format.js";
import { useRuntime } from "../runtime.js";
import { EmptyState, ErrorNote, Skeleton } from "../states.js";

export interface WhyExplanationProps {
  /** The object explained: its Type and id. Until both are known the panel waits. */
  readonly type: string | undefined;
  readonly id: string | undefined;
  /** Who may see the audit log here, said to everyone else: "quality assurance and the auditor". */
  readonly inspectors?: string;
  /** What to say until the object is known. */
  readonly waiting?: string;
}

const OUTCOME: Readonly<Record<Explanation["outcome"], { readonly label: string; readonly tone: string }>> = {
  allowed: { label: "Allowed", tone: "good" },
  partial: { label: "Partly withheld", tone: "warn" },
  refused: { label: "Refused", tone: "bad" },
  "not-found": { label: "Not found", tone: "neutral" },
  unavailable: { label: "Unavailable", tone: "warn" },
  invalid: { label: "Invalid", tone: "neutral" }
};

/** Why a control decided as it did, when the explanation gives no reason in words. */
function controlText(f: Finding): string {
  switch (f.control) {
    case "classification":
      return f.markings?.length ? `Marked ${f.markings.join(", ")}, above your clearance.` : "Its classification is above your clearance.";
    case "member-policy":
      return "A policy on this field does not admit you.";
    case "object-policy":
      return "The policy on this record does not admit you.";
    case "derivation":
      return f.inputs?.length ? `It is computed from ${f.inputs.map(humanize).join(", ")}, which you may not read.` : "It is computed from values you may not read.";
    case "release":
      return "It is not released to you.";
    case "audience":
      return "It is not released to the audience you read for.";
    case "source":
      return "Its source did not answer.";
    case undefined:
      return "You are not told which control decided.";
    default:
      return `Decided by the ${humanize(f.control).toLowerCase()} control.`;
  }
}

function headline(e: Explanation, noun: string, withheld: number): string {
  switch (e.outcome) {
    case "allowed":
      return `You may read this ${noun}, and every value it holds for you is returned.`;
    case "partial":
      return `You may read this ${noun}, but ${withheld === 1 ? "one of its values is" : `${withheld} of its values are`} withheld from you.`;
    case "refused":
      return `You may not read this ${noun}.`;
    case "not-found":
      return "Not found, or not visible to you.";
    default:
      return e.summary;
  }
}

function Part(props: { readonly title: string; readonly children?: ReactNode }) {
  return (
    <div className="ts-why-part">
      <h3>{props.title}</h3>
      {props.children}
    </div>
  );
}

/** The policy, rule and remedy an inspector is shown under a finding. */
function InspectorNote(props: { readonly f: Finding }) {
  const bits = [props.f.policy ? `policy ${props.f.policy}` : "", props.f.rule ?? "", props.f.remedy ? `To change it: ${props.f.remedy}` : ""].filter(Boolean);
  return bits.length ? <div className="ts-muted">{bits.join(". ")}</div> : null;
}

const OPERATION: Readonly<Record<string, string>> = { getObject: "Read the record", getRelationship: "Followed a relationship", query: "Queried", aggregate: "Aggregated", invokeAction: "Invoked an Action", previewAction: "Previewed an Action" };

/** The audit log's decisions, alike ones counted together, newest first: what an inspector reads at a glance. */
function decisions(observed: Explanation["observed"]): { key: string; what: string; decision: "allow" | "deny"; reason?: string; at: string; count: number }[] {
  const groups = new Map<string, { key: string; what: string; decision: "allow" | "deny"; reason?: string; at: string; count: number }>();
  for (const d of observed) {
    const what = `${OPERATION[d.operation ?? ""] ?? humanize(d.operation ?? d.action)}${d.member ? `: ${humanize(d.member).toLowerCase()}` : ""}`;
    const key = `${what}\u0000${d.decision}\u0000${d.reason ?? ""}`;
    const g = groups.get(key);
    if (g) g.count += 1;
    else groups.set(key, { key, what, decision: d.decision, ...(d.reason ? { reason: d.reason } : {}), at: d.at, count: 1 });
  }
  return [...groups.values()].slice(0, 4);
}

/** The values returned to the caller, grouped by the system and record each came from. */
function sources(refs: readonly ProvenanceRef[]): { key: string; system: string; record: string; fields: string[] }[] {
  const groups = new Map<string, { key: string; system: string; record: string; fields: string[] }>();
  for (const r of refs) {
    const record = r.source.recordId ?? r.source.dataSourceId;
    const key = `${r.source.system}\u0000${record}`;
    const g = groups.get(key) ?? { key, system: r.source.system, record, fields: [] };
    if (!g.fields.includes(r.propertyPath)) g.fields.push(r.propertyPath);
    groups.set(key, g);
  }
  return [...groups.values()];
}

/**
 * Why the signed-in person sees what they see of one object (ADR-0089): the
 * decision now, each value withheld and the control that withheld it, where
 * every returned value came from (ADR-0022), and, for an inspector, the
 * recent decisions the audit log holds about them and this object. The body
 * of a node: an application puts it in a `custom` node's frame.
 */
export function WhyExplanation(props: WhyExplanationProps) {
  const { api, client } = useRuntime();
  const [state, setState] = useState<{ explanation?: Explanation; refs?: readonly ProvenanceRef[]; error?: Error }>({});
  const { type, id } = props;
  useEffect(() => {
    if (!type || !id) return;
    let live = true;
    setState({});
    (async () => {
      // The read first, so the audit log already holds it when the decision is explained.
      const row = await client.get(type as never, id, { provenance: true }).catch(() => undefined);
      const explanation = (await api("POST", "/explain", { question: { kind: "read", type, id } })) as Explanation;
      if (live) setState({ explanation, refs: (row as { $provenance?: readonly ProvenanceRef[] } | undefined)?.$provenance ?? [] });
    })().catch((error: Error) => live && setState({ error }));
    return () => {
      live = false;
    };
  }, [api, client, type, id]);

  const e = state.explanation;
  if (!type || !id) return <EmptyState>{props.waiting ?? "Select something to see why you see it."}</EmptyState>;
  if (state.error) return <ErrorNote error={state.error} />;
  if (!e) return <Skeleton lines={4} />;
  const noun = humanize(type.split(".").pop() ?? type).toLowerCase();
  const withheld = e.findings.filter((f) => f.outcome === "withheld" || f.outcome === "not-told");
  const empty = e.findings.filter((f) => f.outcome === "no-value");
  const refusal = e.findings.find((f) => f.outcome === "refused" && !f.member);
  const outcome = OUTCOME[e.outcome];
  const groups = sources(state.refs ?? []);
  return (
    <div className="ts-why" data-outcome={e.outcome}>
      <p className="ts-why-lead">
        <span className="ts-badge" data-tone={outcome.tone}>
          {outcome.label}
        </span>
        <span>{headline(e, noun, withheld.length)}</span>
      </p>
      <div className="ts-why-grid">
        {refusal ? (
          <Part title="Why you were refused">
            <p>{refusal.reason ?? controlText(refusal)}</p>
            <InspectorNote f={refusal} />
          </Part>
        ) : null}
        {withheld.length ? (
          <Part title="Withheld from you">
            <ul>
              {withheld.map((f) => (
                <li key={f.about}>
                  <strong>{humanize(f.member ?? f.about)}</strong>
                  <div className="ts-muted">{f.outcome === "not-told" ? "You are not told how this is decided." : (f.reason ?? controlText(f))}</div>
                  <InspectorNote f={f} />
                </li>
              ))}
            </ul>
          </Part>
        ) : null}
        {e.outcome !== "refused" ? (
          <Part title="Where it came from">
            {groups.length ? (
              <ul>
                {groups.map((g) => (
                  <li key={g.key}>
                    <span className="ts-badge" data-tone="info">
                      {g.system}
                    </span>{" "}
                    <span className="ts-muted">record {g.record}</span>
                    <div>{g.fields.map(humanize).join(", ")}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ts-muted">No value returned to you has a recorded source.</p>
            )}
            {empty.length ? <p className="ts-muted">No value yet: {empty.map((f) => humanize(f.member ?? f.about)).join(", ")}.</p> : null}
          </Part>
        ) : null}
        <Part title="Recent decisions">
          {e.disclosure === "inspector" ? (
            e.observed.length ? (
              <ul>
                {decisions(e.observed).map((d) => (
                  <li key={d.key}>
                    <span className="ts-badge" data-tone={d.decision === "allow" ? "good" : "bad"}>
                      {d.decision === "allow" ? "Allowed" : "Denied"}
                    </span>{" "}
                    {d.what}
                    {d.count > 1 ? `, ${d.count} times` : ""} <span className="ts-muted">{relativeTime(d.at)}</span>
                    {d.reason ? <div className="ts-muted">{d.reason}</div> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ts-muted">The audit log holds no earlier decision about you and this {noun}.</p>
            )
          ) : (
            <p className="ts-muted">The audit log behind this decision is shown to an inspector{props.inspectors ? ` (${props.inspectors})` : ""}, not to you.</p>
          )}
        </Part>
      </div>
      <p className="ts-muted ts-why-caveat">{e.caveat}</p>
    </div>
  );
}
