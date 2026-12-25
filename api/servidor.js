const Fastify = require("fastify");
const { salud } = require("./salud");
const { cobrar } = require("./cobros");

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
  return app;
}

if (require.main === module) {
  crear()
    .listen({ port: Number(process.env.PORT ?? 3000), host: "0.0.0.0" })
    .then((direccion) => console.log(`pagos escucha en ${direccion}`));
}

module.exports = { crear };
