import { COVERAGE, OPERATIONS, QUESTIONS, STAGES, SURFACES, type Step } from "./catalog.js";

/** docs/showcase/coverage.md, from the catalog: which demonstration shows each capability, and the tour, chapter by chapter. */
export function coverageMarkdown(): string {
  const chapters = new Map<string, string>([...QUESTIONS.map((x) => [x.id, x.title] as const), ...OPERATIONS.map((x) => [x.id, x.title] as const)]);
  const step = (s: Step, i: number) => `${i + 1}. ${s.text}${s.link ? ` Open: ${s.link.label}, ${SURFACES[s.link.surface].title}, \`http://127.0.0.1:${SURFACES[s.link.surface].port}${s.link.path}\`` : ""}`;
  const lines = [
    "# Showcase coverage",
    "",
    "Generated from `packages/showcase/src/catalog.ts` by `npm run showcase -- coverage`. A test fails when this file and the catalog disagree.",
    "",
    "## Capabilities and where each is shown",
    "",
    "| Capability | Shown by | Chapter |",
    "| --- | --- | --- |",
    ...COVERAGE.map((c) => `| ${c.feature} | ${c.shownBy.join("; ")} | ${chapters.get(c.chapter)} |`),
    "",
    "## The tour: ten questions",
    ""
  ];
  QUESTIONS.forEach((x, n) => {
    lines.push(`### ${n + 1}. ${x.title}: ${x.question}`, "", x.answer, "");
    x.steps.forEach((s, i) => lines.push(step(s, i)));
    lines.push("");
    for (const c of x.cli) lines.push(`- Terminal: \`${c}\``);
    for (const m of x.mcp) lines.push(`- MCP, ${m.server}: ${m.tools.map((t) => `\`${t}\``).join(", ")}`);
    lines.push(`- Implemented in: ${x.sources.map((s) => `\`${s}\``).join(", ")}`);
    if (x.limits) lines.push(`- What it does not show: ${x.limits}`);
    lines.push("");
  });
  lines.push("## The tour: operating it", "", "These have no page to show them on. Run each command from the repository root after `npm install && npm run build`.", "");
  for (const o of OPERATIONS) {
    lines.push(`### ${o.title}`, "", o.summary, "", `Needs: ${o.needs}`, "");
    o.steps.forEach((s, i) => {
      lines.push(step(s, i));
      for (const r of s.run ?? []) lines.push(`   \`${r}\``);
    });
    lines.push("", `- Implemented in: ${o.sources.map((s) => `\`${s}\``).join(", ")}`);
    if (o.limits) lines.push(`- What it does not show: ${o.limits}`);
    lines.push("");
  }
  lines.push("## Lifecycle stages of the challenge", "", "| Stage | What happens | Evidence |", "| --- | --- | --- |");
  for (const s of STAGES) lines.push(`| ${s.id}. ${s.title} | ${s.what} | \`${s.evidence}\` |`);
  lines.push("");
  return lines.join("\n");
}
