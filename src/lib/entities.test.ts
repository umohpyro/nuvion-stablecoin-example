import assert from "node:assert/strict";
import { test } from "node:test";
import { pickable } from "./entities.ts";

test("the key's own entity comes first, once, even when the list leaves it out", () => {
  const listed = Array.from({ length: 12 }, (_, i) => ({ id: `e${i}`, status: i === 1 ? "pending" : "approved" }));
  const own = { id: "root", status: "approved" };
  assert.deepEqual(pickable(own, listed).map((e) => e.id), ["root", "e0", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9"]);
  assert.deepEqual(pickable(listed[2], listed).slice(0, 2).map((e) => e.id), ["e2", "e0"]);
  assert.equal(pickable(undefined, listed)[0]?.id, "e0");
});
