// REPOSITORIO de reseñas · MongoDB
// Es el ÚNICO archivo que usa el modelo Review: la sintaxis de MongoDB ($in, sort, skip, limit) solo se escribe aquí.
const Review = require("../models/review");

// TODO P2.1 · create(data): crea la reseña · findByBooking(bookingId): busca la reseña de una reserva (o null)
const create = async (data) => Review.create(data);

const findByBooking = async (bookingId) => Review.findOne({ bookingId });

// TODO P3.1 · findPageByTour(tourId, { sortField, sortOrder, skip, limit }): filtra por tour → ordena → salta → limita,
//     sin __v ni userId. Si se ordena por rating, desempate con _id (orden estable entre páginas)

const findPageByTour = async (
    tourId,
    { sortField, sortOrder, skip, limit },
) => {
    const filter = { tour: tourId };

    // Orden principal y desempate por _id cuando ordenamos por rating
    const sort = {
        [sortField]: sortOrder,
        ...(sortField === "rating" ? { _id: sortOrder } : {}),
    };

    return Review.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .select("-__v -userId");
};

const countByTour = async (tourId) => {
    return Review.countDocuments({ tour: tourId });
};


module.exports = { create, findByBooking, findPageByTour, countByTour };
