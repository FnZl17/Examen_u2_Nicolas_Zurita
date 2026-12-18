// REPOSITORIO de reservas · PostgreSQL con Prisma (YA ESTÁ HECHO). Único archivo que usa prisma.booking.
const prisma = require("../db/prisma");

const toId = (id) => parseInt(id, 10);

// Para las reseñas: la reserva con el nombre del viajero (include)
const findByIdWithUser = (id) =>
  Number.isInteger(Number(id))
    ? prisma.booking.findUnique({
        where: { id: toId(id) },
        include: { user: { select: { name: true } } },
      })
    : null;

// Reservas de un usuario, las más recientes primero
const findByUser = (userId) =>
  prisma.booking.findMany({
    where: { userId: toId(userId) },
    orderBy: { id: "desc" },
  });

const create = (data) => prisma.booking.create({ data });

module.exports = { findByIdWithUser, findByUser, create };
