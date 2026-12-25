// Texto del recibo que ve el cliente. El monto va en dólares.
function recibo(cobro) {
  if (cobro.estado !== "ok") throw new Error("solo hay recibo de un cobro correcto");
  return `Recibo de TiendaCloud: $${cobro.monto.toFixed(2)}`;
}

module.exports = { recibo };
