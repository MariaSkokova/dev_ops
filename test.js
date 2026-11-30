const assert = require("node:assert/strict");
const isNumber = require("is-number");

// Basic checks for the is-number dependency.
assert.equal(isNumber(42), true);
assert.equal(isNumber("42"), true);
assert.equal(isNumber("hello"), false);

console.log("All tests passed!");
