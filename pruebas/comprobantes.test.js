const { test } = require("node:test");
const assert = require("node:assert");
const { crear } = require("../api/servidor");

test("entrega un comprobante que existe", async () => {
  const r = await crear().inject("/comprobantes/cobro-1042.txt");
  assert.strictEqual(r.statusCode, 200);
  assert.match(r.body, /25\.50/);
});

test("responde 404 si no existe", async () => {
  const r = await crear().inject("/comprobantes/cobro-9999.txt");
  assert.strictEqual(r.statusCode, 404);
});

test("no deja salir de la carpeta de comprobantes", async () => {
  const r = await crear().inject("/comprobantes/..%2Fpackage.json");
  assert.strictEqual(r.statusCode, 404);
});
