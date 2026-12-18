const { createBooking, listMyBookings } = require("../services/bookingService");
const handleError = require("../utils/handleError");

const create = async (req, res) => {
  try {
    res.status(201).json(await createBooking(req.user.id, req.body ?? {}));
  } catch (error) {
    handleError(res, error);
  }
};

const listMine = async (req, res) => {
  try {
    res.json(await listMyBookings(req.user.id));
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { create, listMine };
