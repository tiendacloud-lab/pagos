// Divide un monto en dólares en cuotas iguales, con dos decimales.
function cuotas(monto, cantidad) {
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error("la cantidad de cuotas debe ser un entero mayor que cero");
  }
  if (cantidad > 12) {
    throw new Error("no se aceptan más de 12 cuotas");
  }
  const cuota = Math.floor((monto / cantidad) * 100) / 100;
  const lista = [];
  for (let i = 0; i < cantidad; i++) {
    lista.push(cuota);
  }
  return lista;
}

module.exports = { cuotas };
