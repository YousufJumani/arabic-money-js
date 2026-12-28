const assert = require("node:assert/strict");
const { test } = require("node:test");

// The CommonJS build must work for require() consumers too.
const { formatMoney, parseMoney } = require("../dist/cjs/index.js");

test("CommonJS build formats and parses", () => {
  assert.equal(formatMoney(123456, { currency: "EGP" }), "1,234.56 ج.م.");
  assert.deepEqual(parseMoney("$9.99"), { minorUnits: 999, currency: "USD" });
});

test("CommonJS build supports three-decimal Gulf currencies", () => {
  assert.equal(formatMoney(1234, { currency: "KWD" }), "1.234 د.ك.");
  assert.deepEqual(parseMoney("1.2345 KWD"), { minorUnits: 1235, currency: "KWD" });
});
