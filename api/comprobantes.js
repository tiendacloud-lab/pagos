const { readFile } = require("node:fs/promises");
const path = require("node:path");

const CARPETA = path.join(__dirname, "..", "comprobantes");
const VALIDO = /^cobro-\d+\.txt$/;

// Devuelve el comprobante que pide el cliente, por ejemplo cobro-1042.txt.
async function comprobante(archivo) {
  if (!VALIDO.test(archivo)) throw new Error("nombre de comprobante no válido");
  return readFile(path.join(CARPETA, archivo), "utf8");
}

module.exports = { comprobante };
