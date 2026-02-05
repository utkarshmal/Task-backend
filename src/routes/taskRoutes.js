const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const validate = require("../middlewares/validate");
const { taskValidation } = require("../validators/taskValidator");

router.post("/", auth, taskValidation, validate, createTask);
router.get("/", auth, getTasks);
router.put("/:id", auth, taskValidation, validate, updateTask);
router.delete("/:id", auth, deleteTask);

module.exports = router;

