// Cobra un pedido. El monto va en dólares.
function cobrar(monto) {
  if (typeof monto !== "number" || !(monto > 0)) throw new Error("el monto debe ser mayor que cero");
  return { estado: "ok", monto };
}

module.exports = { cobrar };
