const test = require("node:test");
const assert = require("node:assert/strict");
const { recibo } = require("../api/Recibos");

test("muestra el monto con dos decimales", () => assert.equal(recibo({ estado: "ok", monto: 10 }), "Recibo de TiendaCloud: $10.00"));
test("no da recibo de un cobro fallido", () => assert.throws(() => recibo({ estado: "rechazado", monto: 10 })));
