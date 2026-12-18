const bookingRepository = require("../repositories/bookingRepository");
const tourRepository = require("../repositories/tourRepository");
const httpError = require("../utils/httpError");

// EJEMPLO (YA ESTÁ HECHO): crear en PostgreSQL validando MongoDB.
// El tourId se guarda como texto; la base no puede comprobarlo (no hay FK entre bases): lo comprueba el servicio.
const createBooking = async (userId, { date, people, tourId }) => {
  const when = new Date(date);
  if (!date || Number.isNaN(when.getTime())) throw httpError(400, "La fecha no es válida");
  if (!Number.isInteger(people) || people < 1) throw httpError(400, "people debe ser un entero positivo");
  if (tourId !== undefined && tourId !== null) {
    if (!tourRepository.isValidId(tourId)) throw httpError(400, "Id de tour inválido");
    if (!(await tourRepository.existsById(tourId))) throw httpError(404, "El tour no existe");
  }
  return bookingRepository.create({ date: when, people, userId, tourId: tourId ?? null });
};

// GET /api/users/me/bookings: reservas del usuario (PostgreSQL) + datos de su tour (MongoDB)
const listMyBookings = async (userId) => {
  // 1. Obtener reservas desde PostgreSQL
  const bookings = await bookingRepository.findByUser(userId);

  // 2. Obtener IDs únicos y no nulos
  const tourIds = [
    ...new Set(
      bookings
        .map((booking) => booking.tourId)
        .filter(Boolean),
    ),
  ];

  // 3. Consultar todos los tours en una sola operación
  const tours = await tourRepository.findByIds(
    tourIds,
    "name code region",
  );

  // 4. Crear un Map usando el _id como clave
  const toursMap = new Map(
    tours.map((tour) => [String(tour._id), tour]),
  );

  // 5. Relacionar cada reserva con su tour
  return bookings.map((booking) => ({
    ...booking,
    tour: booking.tourId
      ? toursMap.get(booking.tourId) ?? null
      : null,
  }));
};


module.exports = { createBooking, listMyBookings };

