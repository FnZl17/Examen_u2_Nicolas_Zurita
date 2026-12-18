const { createReview, listTourReviews } = require("../services/reviewService");
const handleError = require("../utils/handleError");

// (YA ESTÁ HECHO) El controlador solo traduce HTTP ↔ servicio. Los errores pasan por utils/handleError.js (P2.4)
const create = async (req, res) => {
  try {
    const review = await createReview(req.user.id, req.body ?? {});
    res.status(201).json(review);
  } catch (error) {
    handleError(res, error);
  }
};

const listByTour = async (req, res) => {
  try {
    res.json(await listTourReviews(req.params.id, req.query));
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { create, listByTour };
