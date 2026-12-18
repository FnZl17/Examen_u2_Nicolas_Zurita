const { listTours, getTour } = require("../services/tourService");
const handleError = require("../utils/handleError");

const list = async (req, res) => {
  try {
    res.json(await listTours(req.query.q));
  } catch (error) {
    handleError(res, error);
  }
};

const getById = async (req, res) => {
  try {
    res.json(await getTour(req.params.id));
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { list, getById };
