const { readFile } = require("node:fs/promises");
const path = require("node:path");

const CARPETA = path.join(__dirname, "..", "comprobantes");

// Devuelve el comprobante que pide el cliente, por ejemplo cobro-1042.txt.
async function comprobante(archivo) {
  return readFile(path.join(CARPETA, archivo), "utf8");
}

module.exports = { comprobante };
