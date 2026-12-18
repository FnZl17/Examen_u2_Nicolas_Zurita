const tourRepository = require("../repositories/tourRepository");
const httpError = require("../utils/httpError");

const listTours = (q) => tourRepository.search(q);

const getTour = async (id) => {
  if (!tourRepository.isValidId(id)) throw httpError(400, "Id de tour inválido");
  const tour = await tourRepository.findById(id);
  if (!tour) throw httpError(404, "El tour no existe");
  return tour;
};

module.exports = { listTours, getTour };
