const Fastify = require("fastify");
const { salud } = require("./salud");
const { cobrar } = require("./cobros");
const { comprobante } = require("./comprobantes");

// La API de pagos por HTTP. Crear y escuchar van separados para poder probarla sin abrir un puerto.
function crear() {
  const app = Fastify();
  app.get("/salud", async () => salud("pagos"));
  app.post("/cobros", async (peticion, respuesta) => {
    try {
      return cobrar(peticion.body?.monto);
    } catch (error) {
      return respuesta.code(400).send({ error: error.message });
    }
  });
  app.get("/comprobantes/:archivo", async (peticion, respuesta) => {
    try {
      return await comprobante(peticion.params.archivo);
    } catch {
      return respuesta.code(404).send({ error: "no existe ese comprobante" });
    }
  });
  return app;
}

if (require.main === module) {
  crear()
    .listen({ port: Number(process.env.PORT ?? 3000), host: "0.0.0.0" })
    .then((direccion) => console.log(`pagos escucha en ${direccion}`));
}

module.exports = { crear };
