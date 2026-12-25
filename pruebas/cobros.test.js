const test = require("node:test");
const assert = require("node:assert/strict");
const { cobrar } = require("../api/cobros");

test("cobra un monto válido", () => assert.deepEqual(cobrar(10), { estado: "ok", monto: 10 }));
test("rechaza montos menores o iguales a cero", () => {
  assert.throws(() => cobrar(0));
  assert.throws(() => cobrar(-5));
});
test("rechaza montos de más de 5000", () => assert.throws(() => cobrar(5001)));
