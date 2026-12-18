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
  // 1. Validar formato del ID
  if (!tourRepository.isValidId(tourId)) {
    throw httpError(400, "Id de tour inválido");
  }

  // 2. Comprobar que el tour exista
  const exists = await tourRepository.existsById(tourId);

  if (!exists) {
    throw httpError(404, "El tour no existe");
  }

  // 3. Validar paginación
  const page = toPositiveInt(query.page, "page", 1);
  const requestedLimit = toPositiveInt(query.limit, "limit", DEFAULT_LIMIT);

  const limit = Math.min(requestedLimit, MAX_LIMIT);

  const skip = (page - 1) * limit;

  // 4. Validar ordenamiento
  const sort = query.sort ?? "-createdAt";

  const sortOrder = sort.startsWith("-") ? -1 : 1;
  const sortField = sort.replace(/^-/, "");

  if (!SORTABLE_FIELDS.includes(sortField)) {
    throw httpError(
      400,
      `Solo se puede ordenar por: ${SORTABLE_FIELDS.join(", ")}`,
    );
  }

  // 5. Consultar página y total en paralelo
  const [data, total] = await Promise.all([
    reviewRepository.findPageByTour(tourId, {
      sortField,
      sortOrder,
      skip,
      limit,
    }),
    reviewRepository.countByTour(tourId),
  ]);

  // 6. Respuesta paginada
  return {
    data,
    total,
    page,
    limit,
    pages: Math.ceil(total / limit),
  };
};


module.exports = { createReview, listTourReviews };
