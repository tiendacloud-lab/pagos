const test = require("node:test");
const assert = require("node:assert/strict");
const { crear } = require("../api/servidor");

test("GET /salud responde ok", async () => {
  const r = await crear().inject({ method: "GET", url: "/salud" });
  assert.equal(r.statusCode, 200);
  assert.equal(r.json().estado, "ok");
  assert.match(r.json().version, /^\d+\.\d+\.\d+/);
});

test("POST /cobros rechaza un monto negativo con 400", async () => {
  const r = await crear().inject({ method: "POST", url: "/cobros", payload: { monto: -5 } });
  assert.equal(r.statusCode, 400);
});
