const test = require("node:test");
const assert = require("node:assert/strict");
const { salud } = require("../api/salud");

test("responde ok con el nombre del servicio", () => assert.deepEqual(salud("pagos"), { servicio: "pagos", estado: "ok" }));
test("exige el nombre del servicio", () => assert.throws(() => salud()));
