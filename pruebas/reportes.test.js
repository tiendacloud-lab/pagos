const test = require("node:test");
const assert = require("node:assert/strict");
const { resumir, describir } = require("../api/reportes");

const ok = (monto) => ({ estado: "ok", monto });

test("resume solo los cobros correctos", () => {
  const cobros = [ok(100), ok(50), { estado: "rechazado", monto: 900 }];
  assert.deepEqual(resumir(cobros), { correctos: 2, rechazados: 1, total: 150, mayor: 100, promedio: 75 });
});
test("un día sin cobros no divide para cero", () => assert.equal(resumir([]).promedio, 0));
test("el texto dice qué tan bueno fue el día", () => {
  assert.match(describir(resumir([ok(10)])), /Total: \$10\.00\n.*\nDía bajo$/);
  assert.match(describir(resumir([ok(2000)])), /Día normal$/);
  assert.match(describir(resumir([ok(5000), ok(1)])), /Día alto$/);
});
