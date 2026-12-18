const { Router } = require("express");
const router = Router();

router.use("/auth", require("./auth"));
router.use("/tours", require("./tours"));
router.use("/bookings", require("./bookings"));
router.use("/reviews", require("./reviews"));
router.use("/users", require("./users"));

module.exports = router;
