import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

/* Admin styles must stay inside the admin page. An unscoped rule once turned the shop's
   story quote (.side) into a full-height dark panel that hid the section. */
describe("stylesheet", () => {
  it("scopes every admin rule under .ad", () => {
    const css = readFileSync(new URL("../../src/styles/ink.css", import.meta.url), "utf8");
    const a = css.indexOf("/* ---------- admin ---------- */");
    const b = css.indexOf("@media (prefers-reduced-motion");
    expect(a).toBeGreaterThan(0);
    const block = css.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*\{/g, "");
    const selectors = [...block.matchAll(/([^{}]+)\{[^{}]*\}/g)].flatMap(m => m[1]!.split(",").map(s => s.trim())).filter(Boolean);
    expect(selectors.length).toBeGreaterThan(50);
    const leaks = selectors.filter(s => !(s === ".ad" || s.startsWith(".ad ") || s.startsWith(".ad.")));
    expect(leaks).toEqual([]);
  });
});
