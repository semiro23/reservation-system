const { validationResult } = require("express-validator");
const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Hotel = require("../models/Hotel");

// Create a review (only for completed bookings)
exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation error", details: errors.array() });
  }

  try {
    const { bookingId, ratings, title, comment, travelType, positiveHighlights, negativeHighlights } = req.body;

    // Verify booking exists and belongs to user
    const booking = await Booking.findOne({
      _id: bookingId,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Only allow reviews for completed bookings
    if (booking.status !== "completed") {
      return res.status(400).json({ message: "Can only review completed bookings" });
    }

    // Check if review already exists for this booking
    const existingReview = await Review.findOne({ booking: bookingId });
    if (existingReview) {
      return res.status(409).json({ message: "Review already exists for this booking" });
    }

    // Create review
    const review = await Review.create({
      user: req.user.id,
      hotel: booking.hotel,
      booking: bookingId,
      ratings,
      title,
      comment,
      travelType: travelType || "solo",
      positiveHighlights: positiveHighlights || [],
      negativeHighlights: negativeHighlights || [],
      isVerified: true
    });

    // Update hotel ratings
    await updateHotelRatings(booking.hotel);

    // Populate review data
    await review.populate("user", "name");
    await review.populate("hotel", "name");

    return res.status(201).json(review);
  } catch (err) {
    console.error("Review create error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get all reviews for a hotel
exports.listByHotel = async (req, res) => {
  try {
    const { hotelId } = req.params;
    const { sort = "-createdAt", limit = 20, page = 1 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review.find({ hotel: hotelId, isPublished: true })
      .populate("user", "name")
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Review.countDocuments({ hotel: hotelId, isPublished: true });

    return res.json({
      items: reviews,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    console.error("Review list error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get user's reviews
exports.listByUser = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user.id })
      .populate("hotel", "name location images")
      .sort({ createdAt: -1 });

    return res.json({ items: reviews, total: reviews.length });
  } catch (err) {
    console.error("User reviews error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get single review
exports.getOne = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate("user", "name")
      .populate("hotel", "name location images");

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    return res.json(review);
  } catch (err) {
    return res.status(400).json({ message: "Invalid review ID" });
  }
};

// Update review (only by owner)
exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation error", details: errors.array() });
  }

  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    const { ratings, title, comment, travelType, positiveHighlights, negativeHighlights } = req.body;

    if (ratings) review.ratings = ratings;
    if (title) review.title = title;
    if (comment) review.comment = comment;
    if (travelType) review.travelType = travelType;
    if (positiveHighlights) review.positiveHighlights = positiveHighlights;
    if (negativeHighlights) review.negativeHighlights = negativeHighlights;

    await review.save();

    // Update hotel ratings
    await updateHotelRatings(review.hotel);

    return res.json(review);
  } catch (err) {
    console.error("Review update error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Delete review (only by owner)
exports.remove = async (req, res) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    const hotelId = review.hotel;
    await review.deleteOne();

    // Update hotel ratings
    await updateHotelRatings(hotelId);

    return res.json({ message: "Review deleted successfully" });
  } catch (err) {
    console.error("Review delete error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Mark review as helpful
exports.markHelpful = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    review.helpfulCount += 1;
    await review.save();

    return res.json({ message: "Marked as helpful", helpfulCount: review.helpfulCount });
  } catch (err) {
    return res.status(400).json({ message: "Invalid review ID" });
  }
};

// Add hotel response to review (admin only - for now, any authenticated user)
exports.addResponse = async (req, res) => {
  try {
    const { text, respondedBy } = req.body;

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    review.response = {
      text,
      respondedBy: respondedBy || "Hotel Management",
      respondedAt: new Date()
    };

    await review.save();

    return res.json(review);
  } catch (err) {
    console.error("Add response error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Helper function to update hotel ratings
async function updateHotelRatings(hotelId) {
  try {
    const reviews = await Review.find({ hotel: hotelId, isPublished: true });

    if (reviews.length === 0) {
      await Hotel.findByIdAndUpdate(hotelId, {
        "rating.average": 0,
        "rating.count": 0,
        "rating.breakdown": {
          cleanliness: 0,
          comfort: 0,
          location: 0,
          facilities: 0,
          staff: 0,
          valueForMoney: 0
        }
      });
      return;
    }

    const count = reviews.length;
    let totalOverall = 0;
    let totalCleanliness = 0;
    let totalComfort = 0;
    let totalLocation = 0;
    let totalFacilities = 0;
    let totalStaff = 0;
    let totalValue = 0;

    reviews.forEach(review => {
      totalOverall += review.overallRating;
      totalCleanliness += review.ratings.cleanliness;
      totalComfort += review.ratings.comfort;
      totalLocation += review.ratings.location;
      totalFacilities += review.ratings.facilities;
      totalStaff += review.ratings.staff;
      totalValue += review.ratings.valueForMoney;
    });

    await Hotel.findByIdAndUpdate(hotelId, {
      "rating.average": Number((totalOverall / count).toFixed(1)),
      "rating.count": count,
      "rating.breakdown": {
        cleanliness: Number((totalCleanliness / count).toFixed(1)),
        comfort: Number((totalComfort / count).toFixed(1)),
        location: Number((totalLocation / count).toFixed(1)),
        facilities: Number((totalFacilities / count).toFixed(1)),
        staff: Number((totalStaff / count).toFixed(1)),
        valueForMoney: Number((totalValue / count).toFixed(1))
      }
    });
  } catch (err) {
    console.error("Update hotel ratings error:", err);
  }
}
