const test = require("node:test");
const assert = require("node:assert/strict");
const { cuotas } = require("../api/cuotas");

const enCentavos = (lista) => lista.reduce((suma, c) => suma + Math.round(c * 100), 0);

test("las cuotas suman el total, sin perder centavos", () => assert.equal(enCentavos(cuotas(100, 3)), 10000));
test("rechaza cero cuotas y más de 12", () => {
  assert.throws(() => cuotas(100, 0), /mayor que cero/);
  assert.throws(() => cuotas(100, 13), /más de 12/);
});
