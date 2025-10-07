const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const auth = require("../middleware/auth");

// Validation middleware
const reviewValidation = [
  body("bookingId").isMongoId().withMessage("Valid booking ID required"),
  body("ratings.cleanliness").isFloat({ min: 0, max: 10 }).withMessage("Cleanliness rating 0-10"),
  body("ratings.comfort").isFloat({ min: 0, max: 10 }).withMessage("Comfort rating 0-10"),
  body("ratings.location").isFloat({ min: 0, max: 10 }).withMessage("Location rating 0-10"),
  body("ratings.facilities").isFloat({ min: 0, max: 10 }).withMessage("Facilities rating 0-10"),
  body("ratings.staff").isFloat({ min: 0, max: 10 }).withMessage("Staff rating 0-10"),
  body("ratings.valueForMoney").isFloat({ min: 0, max: 10 }).withMessage("Value rating 0-10"),
  body("title").isString().isLength({ min: 3, max: 100 }).withMessage("Title 3-100 chars"),
  body("comment").isString().isLength({ min: 10, max: 1000 }).withMessage("Comment 10-1000 chars"),
  body("travelType").optional().isIn(["solo", "couple", "family", "business", "friends"]),
  body("positiveHighlights").optional().isArray(),
  body("negativeHighlights").optional().isArray()
];

const updateValidation = [
  body("ratings.cleanliness").optional().isFloat({ min: 0, max: 10 }),
  body("ratings.comfort").optional().isFloat({ min: 0, max: 10 }),
  body("ratings.location").optional().isFloat({ min: 0, max: 10 }),
  body("ratings.facilities").optional().isFloat({ min: 0, max: 10 }),
  body("ratings.staff").optional().isFloat({ min: 0, max: 10 }),
  body("ratings.valueForMoney").optional().isFloat({ min: 0, max: 10 }),
  body("title").optional().isString().isLength({ min: 3, max: 100 }),
  body("comment").optional().isString().isLength({ min: 10, max: 1000 }),
  body("travelType").optional().isIn(["solo", "couple", "family", "business", "friends"]),
  body("positiveHighlights").optional().isArray(),
  body("negativeHighlights").optional().isArray()
];

// Public routes
// GET /api/reviews/hotel/:hotelId - Get all reviews for a hotel
router.get("/hotel/:hotelId", reviewController.listByHotel);

// GET /api/reviews/:id - Get single review
router.get("/:id", reviewController.getOne);

// Protected routes (require authentication)
// GET /api/reviews/user/me - Get current user's reviews
router.get("/user/me", auth, reviewController.listByUser);

// POST /api/reviews - Create new review
router.post("/", auth, reviewValidation, reviewController.create);

// PUT /api/reviews/:id - Update review
router.put("/:id", auth, updateValidation, reviewController.update);

// DELETE /api/reviews/:id - Delete review
router.delete("/:id", auth, reviewController.remove);

// POST /api/reviews/:id/helpful - Mark review as helpful
router.post("/:id/helpful", auth, reviewController.markHelpful);

// POST /api/reviews/:id/response - Add hotel response (admin)
router.post("/:id/response", auth, reviewController.addResponse);

module.exports = router;
