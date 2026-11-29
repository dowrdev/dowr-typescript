import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { version, homepage } from "./index.js";

const bin = fileURLToPath(new URL("./bin/dowr.js", import.meta.url));
const run = (...args) => execFileSync(process.execPath, [bin, ...args], { encoding: "utf8" });

test("exports version and homepage", () => {
  assert.equal(version, "0.0.1");
  assert.equal(homepage, "https://dowr.dev");
});

test("prints version and homepage", () => {
  const out = run();
  assert.match(out, /dowr 0\.0\.1/);
  assert.match(out, /https:\/\/dowr\.dev/);
});

test("--version prints only the version", () => {
  assert.equal(run("--version").trim(), "dowr 0.0.1");
});
