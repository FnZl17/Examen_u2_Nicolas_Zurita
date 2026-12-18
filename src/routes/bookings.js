const { Router } = require("express");
const { create } = require("../controllers/bookingController");
const authenticateToken = require("../middlewares/auth");
const router = Router();

router.post("/", authenticateToken, create);

module.exports = router;
