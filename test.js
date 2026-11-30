const assert = require("node:assert/strict");
const isNumber = require("is-number");

assert.equal(isNumber(42), true);
assert.equal(isNumber("42"), true);
assert.equal(isNumber("hello"), false);

console.log("All tests passed!");
