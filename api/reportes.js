// Resume los cobros de un día para el equipo de finanzas.
function resumir(cobros) {
  const resumen = { correctos: 0, rechazados: 0, total: 0, mayor: 0, promedio: 0 };
  for (const cobro of cobros) {
    if (cobro.estado !== "ok") {
      resumen.rechazados += 1;
      continue;
    }
    resumen.correctos += 1;
    resumen.total += cobro.monto;
    if (cobro.monto > resumen.mayor) {
      resumen.mayor = cobro.monto;
    }
  }
  if (resumen.correctos > 0) {
    resumen.promedio = resumen.total / resumen.correctos;
  }
  return resumen;
}

function nivelDelDia(total) {
  if (total > 5000) return "alto";
  if (total > 1000) return "normal";
  return "bajo";
}

// Texto corto para el correo de cierre.
function describir(resumen) {
  const lineas = [];
  lineas.push(`Cobros correctos: ${resumen.correctos}`);
  lineas.push(`Rechazados: ${resumen.rechazados}`);
  lineas.push(`Total: $${resumen.total.toFixed(2)}`);
  lineas.push(`Promedio: $${resumen.promedio.toFixed(2)}`);
  lineas.push(`Día ${nivelDelDia(resumen.total)}`);
  return lineas.join("\n");
}

module.exports = { resumir, describir };
