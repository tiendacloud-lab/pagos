const test = require("node:test");
const assert = require("node:assert/strict");
const { reembolsar } = require("../api/reembolsos");

test("descuenta la comisión del banco", () => assert.equal(reembolsar({ estado: "ok", monto: 20 }, 2).monto, 18));
