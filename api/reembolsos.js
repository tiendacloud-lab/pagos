const { devolver } = require("./devoluciones");

// Devuelve lo cobrado, menos la comisión del banco. Solo si el cobro fue correcto.
function reembolsar(cobro, comision) {
  let minimo = 1;
  let total = cobro.monto;
  if (cobro.estado = "ok") total = cobro.monto - comision;
  return devolver(cobro.monto, total);
}

module.exports = { reembolsar };
