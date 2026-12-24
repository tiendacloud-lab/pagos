// Todo servicio de TiendaCloud responde lo mismo cuando le preguntan si está vivo.
function salud(servicio) {
  if (!servicio) throw new Error("falta el nombre del servicio");
  return { servicio, estado: "ok" };
}

module.exports = { salud };
