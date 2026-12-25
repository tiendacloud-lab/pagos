const { devolver } = require("./devoluciones");

// Devuelve lo cobrado, menos la comisión del banco. Solo si el cobro fue correcto.
function reembolsar(cobro, comision) {
  if (cobro.estado !== "ok") throw new Error("solo se reembolsa un cobro correcto");
  return devolver(cobro.monto, cobro.monto - comision);
}

module.exports = { reembolsar };
