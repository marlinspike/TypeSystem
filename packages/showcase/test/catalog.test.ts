import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { COVERAGE, OPERATIONS, QUESTIONS, ROOT, STAGES, SURFACES, coverageMarkdown } from "../src/index.js";

/** Every source file of the servers whose tools the catalog names. Tool names are written whole or as the reserved prefix plus the rest. */
const toolSources = ["packages/mcp-server/src", "packages/compiler/src", "packages/onboard/src"]
  .flatMap((dir) => readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".ts")).map((f) => readFileSync(path.join(ROOT, dir, f), "utf8")))
  .join("\n");

describe("the showcase catalog", () => {
  it("asks the ten questions, each walked on a surface, from a terminal and over MCP", () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(["systems", "objects", "relationships", "identity", "provenance", "consumers", "workflow", "failure", "evolve", "regressions"]);
    for (const q of QUESTIONS) {
      expect(q.steps.length, q.id).toBeGreaterThan(1);
      expect(q.steps.some((s) => s.link), `${q.id} opens a surface`).toBe(true);
      expect(q.cli.length, q.id).toBeGreaterThan(0);
      expect(q.mcp.length, q.id).toBeGreaterThan(0);
    }
    for (const l of [...QUESTIONS, ...OPERATIONS].flatMap((c) => c.steps.flatMap((s) => (s.link ? [s.link] : [])))) {
      expect(SURFACES[l.surface], l.label).toBeDefined();
      expect(l.path.startsWith("/"), l.path).toBe(true);
    }
  });

  it("gives every operation without a page its commands", () => {
    expect(new Set([...QUESTIONS, ...OPERATIONS].map((c) => c.id)).size).toBe(QUESTIONS.length + OPERATIONS.length);
    for (const o of OPERATIONS) expect(o.steps.flatMap((s) => s.run ?? []).length, o.id).toBeGreaterThan(0);
  });

  it("says nothing with an em dash", () => {
    expect(JSON.stringify([QUESTIONS, OPERATIONS, COVERAGE])).not.toMatch(/\u2014/);
  });

  it("names only files that exist", () => {
    const named = [...QUESTIONS.flatMap((q) => q.sources), ...OPERATIONS.flatMap((o) => o.sources), ...STAGES.map((s) => s.evidence)];
    expect(named.filter((f) => !existsSync(path.join(ROOT, f)))).toEqual([]);
  });

  it("names only MCP tools a server registers", () => {
    const tools = [...new Set(QUESTIONS.flatMap((q) => q.mcp.flatMap((m) => m.tools)))];
    const missing = tools.filter((t) => {
      const rest = t.replace(/^typesys_/, "");
      return !new RegExp(`(typesys_|\\{p\\}|PREFIX\\})${rest}\\b`).test(toolSources);
    });
    expect(missing).toEqual([]);
  });

  it("walks stages A to F, and every capability row names a chapter", () => {
    expect(STAGES.map((s) => s.id)).toEqual(["A", "B", "C", "D", "E", "F"]);
    const ids = new Set([...QUESTIONS, ...OPERATIONS].map((c) => c.id));
    for (const c of COVERAGE) expect(ids.has(c.chapter), c.feature).toBe(true);
  });

  it("matches docs/showcase/coverage.md (regenerate with `npm run showcase -- coverage --write`)", () => {
    expect(readFileSync(path.join(ROOT, "docs/showcase/coverage.md"), "utf8")).toBe(coverageMarkdown());
  });
});
