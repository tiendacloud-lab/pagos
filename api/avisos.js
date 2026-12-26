const template = require("lodash/template");

// Texto del aviso que recibe el cliente cuando su cobro termina.
const texto = template("Hola <%= nombre %>: tu pago de $<%= monto %> fue <%= estado %>.");

function aviso({ nombre, monto, estado }) {
  return texto({ nombre, monto: monto.toFixed(2), estado });
}

module.exports = { aviso };
