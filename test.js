const { test } = require("node:test");
const assert = require("node:assert");
const { getMessage } = require("./app");

test("Application should return correct message", () => {
    assert.strictEqual(
        getMessage(),
        "Hello! Automatically deployed using Jenkins CI/CD."
    );
});