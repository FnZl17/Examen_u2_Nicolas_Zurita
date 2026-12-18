const { Router } = require("express");
const { listMine } = require("../controllers/bookingController");
const authenticateToken = require("../middlewares/auth");
const router = Router();

router.get("/me/bookings", authenticateToken, listMine); // P4 (la ruta ya está montada)

module.exports = router;
