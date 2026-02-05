const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");
const { getAllUsers } = require("../controllers/adminController");

router.get("/users", auth, role("admin"), getAllUsers);

module.exports = router;
