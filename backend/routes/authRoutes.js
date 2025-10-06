const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/authController");
const router = express.Router();

// ping
router.get("/ping", (req, res) => res.json({ msg: "auth route ok" }));

// register
router.post(
  "/register",
  [
    body("name").isString().isLength({ min: 2 }).withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isString().isLength({ min: 6 }).withMessage("Password min 6 chars")
  ],
  register
);

// login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isString().isLength({ min: 1 }).withMessage("Password is required")
  ],
  login
);

module.exports = router;
