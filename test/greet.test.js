import test from "node:test";
import assert from "node:assert/strict";
import { formatGreeting } from "../src/greet.js";

test("formatGreeting formats a valid name", () => {
  assert.equal(
    formatGreeting("  GitHub  "),
    "你好，GitHub！CI/CD 自动部署已生效。",
  );
});

test("formatGreeting throws on empty input", () => {
  assert.throws(() => formatGreeting("   "), /empty/);
});
