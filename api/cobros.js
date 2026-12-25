// Cobra un pedido. El monto va en dólares.
function cobrar(monto) {
  if (typeof monto !== "number" || !(monto > 0)) throw new Error("el monto debe ser mayor que cero");
  if (monto > 5000) throw new Error("el monto no puede pasar de 5000");
  return { estado: "ok", monto };
}

module.exports = { cobrar };
