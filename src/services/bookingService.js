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
  const bookings = await bookingRepository.findByUser(userId);
  // TODO P4.2 · Junte los tours SIN N+1: ids únicos y no nulos → UNA consulta (findByIds con "name code region")
  //     → Map por _id en texto → cada reserva con su tour (o null si no tiene). Nada de findById dentro de map/for.
  return bookings.map((booking) => ({ ...booking, tour: null }));
};

module.exports = { createBooking, listMyBookings };
