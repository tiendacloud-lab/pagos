// Conexión con el banco. La clave llega por variable de entorno, nunca en el código.
module.exports = {
  url: process.env.BANCO_URL ?? "https://banco.example.com",
  apiKey: process.env.BANCO_CLAVE,
};
