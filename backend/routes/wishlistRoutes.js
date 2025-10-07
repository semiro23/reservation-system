const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlistController");
const auth = require("../middleware/auth");

// All wishlist routes require authentication
router.use(auth);

// GET /api/wishlist - Get user's wishlist
router.get("/", wishlistController.get);

// POST /api/wishlist - Add hotel to wishlist
router.post("/", wishlistController.add);

// DELETE /api/wishlist/:hotelId - Remove hotel from wishlist
router.delete("/:hotelId", wishlistController.remove);

// DELETE /api/wishlist - Clear entire wishlist
router.delete("/", wishlistController.clear);

module.exports = router;
