const { test } = require("node:test");
const assert = require("node:assert");
const { aviso } = require("../api/avisos");

test("el aviso lleva nombre, monto con centavos y estado", () => {
  assert.strictEqual(aviso({ nombre: "Ana", monto: 25.5, estado: "aprobado" }), "Hola Ana: tu pago de $25.50 fue aprobado.");
});
