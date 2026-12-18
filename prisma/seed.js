// Seed de las DOS bases (YA ESTÁ HECHO): npm run db:seed (se puede correr varias veces)
require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const prisma = require("../src/db/prisma");
const Tour = require("../src/models/tour");
const Review = require("../src/models/review");

const TOURS = [
  { name: "Quilotoa y su laguna", code: "TR-001", region: "sierra", durationHours: 10, price: 45,
    itinerary: [{ stop: "Zumbahua", minutes: 30 }, { stop: "Mirador del Quilotoa", minutes: 60 }, { stop: "Laguna", minutes: 90 }] },
  { name: "Cotopaxi en bicicleta", code: "TR-002", region: "sierra", durationHours: 8, price: 60,
    itinerary: [{ stop: "Refugio José Rivas", minutes: 45 }, { stop: "Laguna de Limpiopungo", minutes: 40 }] },
  { name: "Cuyabeno a fondo", code: "TR-003", region: "amazonia", durationHours: 72, price: 320,
    itinerary: [{ stop: "Lago Agrio", minutes: 60 }, { stop: "Laguna Grande", minutes: 120 }] },
  { name: "Isla de la Plata", code: "TR-004", region: "costa", durationHours: 9, price: 55,
    itinerary: [{ stop: "Puerto López", minutes: 30 }, { stop: "Sendero de los piqueros", minutes: 120 }] },
];

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  // 1. Limpiar (primero lo que depende: reservas antes que usuarios; reseñas antes que tours)
  await prisma.booking.deleteMany();
  await prisma.user.deleteMany();
  await Review.deleteMany();
  await Tour.deleteMany();

  // 2. MongoDB: catálogo de tours (create → ejecuta validaciones y pre("validate"))
  const tours = [];
  for (const data of TOURS) tours.push(await Tour.create(data));

  // 3. PostgreSQL: usuarios con contraseña cifrada
  const hash = (text) => bcrypt.hash(text, 10);
  await prisma.user.create({ data: { name: "Admin Ruta Andina", email: "admin@rutaandina.ec", password: await hash("Admin123*"), role: "ADMIN" } });
  const ana = await prisma.user.create({ data: { name: "Ana Pillajo", email: "ana@rutaandina.ec", password: await hash("Ana12345*") } });
  const luis = await prisma.user.create({ data: { name: "Luis Cando", email: "luis@rutaandina.ec", password: await hash("Luis12345*") } });

  // 4. PostgreSQL: reservas que guardan el _id del tour como texto
  await prisma.booking.createMany({
    data: [
      { date: new Date("2027-01-10T08:00:00Z"), people: 2, userId: ana.id, tourId: tours[0]._id.toString() },
      { date: new Date("2027-01-20T07:00:00Z"), people: 1, userId: ana.id, tourId: tours[2]._id.toString() },
      { date: new Date("2027-02-02T08:00:00Z"), people: 3, userId: luis.id, tourId: tours[0]._id.toString() },
      { date: new Date("2026-06-15T08:00:00Z"), people: 2, userId: luis.id, tourId: null }, // reserva antigua sin tour
    ],
  });

  console.log(`Seed listo: ${tours.length} tours (MongoDB) · 3 usuarios y 4 reservas (PostgreSQL)`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await mongoose.disconnect();
  });
