const test = require("node:test");
const assert = require("node:assert/strict");
const { cuotas } = require("../api/cuotas");

test("rechaza cero cuotas", () => assert.throws(() => cuotas(100, 0)));
