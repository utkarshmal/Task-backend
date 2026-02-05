const { body } = require("express-validator");

exports.taskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Task title is required"),
];
