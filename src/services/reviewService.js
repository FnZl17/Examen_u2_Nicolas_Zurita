const bookingRepository = require("../repositories/bookingRepository");
const reviewRepository = require("../repositories/reviewRepository");
const tourRepository = require("../repositories/tourRepository");
const httpError = require("../utils/httpError");

// POST /api/reviews: crear en MongoDB validando PostgreSQL
const createReview = async (userId, { bookingId, rating, comment, tags } = {}) => {
  // TODO P2.2 · 1) La reserva existe en PostgreSQL (bookingRepository.findByIdWithUser) → si no, 404 "La reserva no existe"
  const booking = await bookingRepository.findByIdWithUser(bookingId);

  if (!booking) {
    throw httpError(404, "La reserva no existe");
  }
  //     2) Es del usuario del token → si no, 403 "La reserva no es tuya"
  if (booking.userId !== userId) {
    throw httpError(403, "La reserva no es tuya");
  }
  //     3) Tiene tour → si no, 409 "La reserva no tiene tour"
  if (!booking.tourId) {
    throw httpError(409, "La reserva no tiene tour");
  }
  //     4) No tiene reseña todavía (reviewRepository.findByBooking) → si ya tiene, 409 "Esta reserva ya tiene una reseña"
  const existingReview =
    await reviewRepository.findByBooking(bookingId);

  if (existingReview) {
    throw httpError(409, "Esta reserva ya tiene una reseña");
  }
  //     5) Crea la reseña: userId SALE DEL TOKEN (nunca del body), travelerName se COPIA de PostgreSQL,
  return reviewRepository.create({
    bookingId: booking.id,
    userId: booking.userId,
    travelerName: booking.user.name,
    tour: booking.tourId,
    rating,
    comment,
    tags,
  });
  //     tour = booking.tourId (el String de PostgreSQL vuelve a ser ObjectId)
  throw httpError(501, "Pendiente: P2 · crear reseña");
};

// GET /api/tours/:id/reviews?page=1&limit=10&sort=-createdAt
const SORTABLE_FIELDS = ["createdAt", "rating"];
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

// "2" → 2; vacío → valor por defecto; "0", "-1", "abc" → 400
const toPositiveInt = (value, name, fallback) => {
  if (value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) throw httpError(400, `${name} debe ser un entero positivo`);
  return n;
};

const listTourReviews = async (tourId, query = {}) => {
  // TODO P3.3 · 1) tourId con formato válido (400 "Id de tour inválido") y existente (404 "El tour no existe")
  //     2) page y limit con toPositiveInt (por defecto 1 y 10); limit nunca mayor que MAX_LIMIT
  //     3) sort por defecto "-createdAt"; solo SORTABLE_FIELDS (400 "Solo se puede ordenar por: createdAt, rating")
  //     4) Página y total EN PARALELO (Promise.all) → { data, total, page, limit, pages }
  throw httpError(501, "Pendiente: P3 · listar reseñas");
};

module.exports = { createReview, listTourReviews };
