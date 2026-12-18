const { Router } = require("express");
const { list, getById } = require("../controllers/tourController");
const { listByTour } = require("../controllers/reviewController");
const router = Router();

router.get("/", list);
router.get("/:id", getById);
router.get("/:id/reviews", listByTour); // P3 (la ruta ya está montada)

module.exports = router;
