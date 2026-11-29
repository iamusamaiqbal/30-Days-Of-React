import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { OWNER_UIDS } from "../../src/lib/firebase";

describe("owners", () => {
  it("lists the same owners in the app and in the security rules", () => {
    const rules = readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8");
    const fn = rules.match(/function isOwner\(\)[^]*?\]; \}/)?.[0] ?? "";
    const inRules = [...fn.matchAll(/"([A-Za-z0-9]{20,128})"/g)].map(m => m[1]);
    expect(inRules.length).toBeGreaterThan(0);
    expect([...inRules].sort()).toEqual([...OWNER_UIDS].sort());
  });
});
