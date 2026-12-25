const test = require("node:test");
const assert = require("node:assert/strict");
const { reembolsar } = require("../api/reembolsos");

test("descuenta la comisión del banco", () => assert.equal(reembolsar({ estado: "ok", monto: 20 }, 2).monto, 18));
test("no reembolsa un cobro rechazado", () => assert.throws(() => reembolsar({ estado: "rechazado", monto: 20 }, 2), /cobro correcto/));
