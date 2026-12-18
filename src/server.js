// SERVER: arranca solo si PostgreSQL y MongoDB responden (YA ESTÁ HECHO)
require("dotenv").config();
const app = require("./app");
const prisma = require("./db/prisma");
const connectMongo = require("./db/mongo");

const PORT = process.env.PORT || 3030;

const start = async () => {
  await prisma.$connect();
  await connectMongo();
  app.listen(PORT, () => {
    console.log(`Ruta Andina en http://localhost:${PORT} · PostgreSQL y MongoDB conectados`);
  });
};

start().catch((error) => {
  console.error("No se pudo iniciar la API:", error.message);
  process.exit(1);
});
