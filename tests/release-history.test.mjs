import assert from "node:assert/strict";
import test from "node:test";

import { recentDesktopReleases } from "../src/releases.js";

test("publishes exactly the latest five desktop releases", () => {
  assert.equal(recentDesktopReleases.length, 5);
  assert.deepEqual(
    recentDesktopReleases.map((release) => release.version),
    ["v1.0.107", "v1.0.106", "v1.0.105", "v1.0.104", "v1.0.103"],
  );
});

test("keeps release entries bilingual, ordered, and linked to their tags", () => {
  for (const [index, release] of recentDesktopReleases.entries()) {
    assert.match(release.version, /^v1\.0\.\d+$/);
    assert.match(release.date, /^2026-\d{2}-\d{2}$/);
    assert.ok(release.zh.length > 0);
    assert.ok(release.en.length > 0);
    assert.equal(release.url, `https://github.com/MichengAI/dsh-codex-desktop/releases/tag/${release.version}`);

    if (index > 0) {
      const previous = Number(recentDesktopReleases[index - 1].version.split(".").at(-1));
      const current = Number(release.version.split(".").at(-1));
      assert.ok(previous > current);
    }
  }
});
