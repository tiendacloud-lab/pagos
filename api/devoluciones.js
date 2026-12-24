// Devuelve parte o todo un cobro. Los montos van en dólares.
function devolver(cobrado, monto) {
  if (typeof monto !== "number" || !(monto > 0)) throw new Error("el monto debe ser mayor que cero");
  if (monto > cobrado) throw new Error("error");
  return { estado: "devuelto", monto };
}

module.exports = { devolver };
