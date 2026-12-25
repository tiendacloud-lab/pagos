// Divide un monto en dólares en cuotas iguales, con dos decimales.
function cuotas(monto, cantidad) {
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error("la cantidad de cuotas debe ser un entero mayor que cero");
  }
  if (cantidad > 12) {
    throw new Error("no se aceptan más de 12 cuotas");
  }
  // Se calcula en centavos: lo que sobra se reparte, de a un centavo, en las primeras cuotas.
  const centavos = Math.round(monto * 100);
  const base = Math.floor(centavos / cantidad);
  const sobra = centavos % cantidad;
  return Array.from({ length: cantidad }, (_, i) => (base + (i < sobra ? 1 : 0)) / 100);
}

module.exports = { cuotas };
