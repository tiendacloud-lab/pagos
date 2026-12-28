const test = require("node:test");
const assert = require("node:assert/strict");
const { salud } = require("../api/salud");
const { version } = require("../package.json");

test("responde ok con el nombre y la versión", () => assert.deepEqual(salud("pagos"), { servicio: "pagos", estado: "ok", version }));
test("exige el nombre del servicio", () => assert.throws(() => salud()));
