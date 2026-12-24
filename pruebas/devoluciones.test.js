const test = require("node:test");
const assert = require("node:assert/strict");
const { devolver } = require("../api/devoluciones");

test("devuelve parte de un cobro", () => assert.deepEqual(devolver(20, 5), { estado: "devuelto", monto: 5 }));
test("rechaza devolver cero", () => assert.throws(() => devolver(20, 0)));
test("no devuelve más de lo cobrado", () => assert.throws(() => devolver(20, 25), /más de lo cobrado/));
