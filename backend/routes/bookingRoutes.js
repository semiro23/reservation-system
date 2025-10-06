const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const auth = require("../middleware/auth");

// Validation middleware
const bookingValidation = [
  body("hotelId").isMongoId().withMessage("Valid hotel ID required"),
  body("checkIn").isISO8601().withMessage("Valid check-in date required"),
  body("checkOut").isISO8601().withMessage("Valid check-out date required"),
  body("guests").isInt({ min: 1 }).withMessage("At least 1 guest required"),
  body("rooms").isInt({ min: 1 }).withMessage("At least 1 room required"),
  body("specialRequests").optional().isString().trim()
];

const updateValidation = [
  body("checkIn").optional().isISO8601().withMessage("Valid check-in date required"),
  body("checkOut").optional().isISO8601().withMessage("Valid check-out date required"),
  body("guests").optional().isInt({ min: 1 }).withMessage("At least 1 guest required"),
  body("rooms").optional().isInt({ min: 1 }).withMessage("At least 1 room required"),
  body("specialRequests").optional().isString().trim()
];

// All booking routes require authentication
router.use(auth);

// GET /api/bookings - Get user's bookings
router.get("/", bookingController.list);

// GET /api/bookings/:id - Get specific booking
router.get("/:id", bookingController.getOne);

// POST /api/bookings - Create new booking
router.post("/", bookingValidation, bookingController.create);

// PUT /api/bookings/:id - Update booking
router.put("/:id", updateValidation, bookingController.update);

// DELETE /api/bookings/:id - Cancel booking
router.delete("/:id", bookingController.cancel);

// GET /api/bookings/ping - Health check
router.get("/ping", (req, res) => res.json({ msg: "booking route ok" }));

module.exports = router;
