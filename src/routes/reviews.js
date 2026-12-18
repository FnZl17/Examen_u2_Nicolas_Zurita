const { Router } = require("express");
const { create } = require("../controllers/reviewController");
const authenticateToken = require("../middlewares/auth");
const router = Router();

router.post("/", authenticateToken, create); // P2 (la ruta ya está montada)

module.exports = router;
