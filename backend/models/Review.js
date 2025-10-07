const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true
    },
    
    // Overall rating (booking.com style: 0-10 scale)
    overallRating: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    },
    
    // Detailed ratings (0-10 scale)
    ratings: {
      cleanliness: { type: Number, required: true, min: 0, max: 10 },
      comfort: { type: Number, required: true, min: 0, max: 10 },
      location: { type: Number, required: true, min: 0, max: 10 },
      facilities: { type: Number, required: true, min: 0, max: 10 },
      staff: { type: Number, required: true, min: 0, max: 10 },
      valueForMoney: { type: Number, required: true, min: 0, max: 10 }
    },
    
    // Review content
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },
    
    // Positive and negative highlights
    positiveHighlights: {
      type: [String],
      default: []
    },
    negativeHighlights: {
      type: [String],
      default: []
    },
    
    // Travel type
    travelType: {
      type: String,
      enum: ["solo", "couple", "family", "business", "friends"],
      default: "solo"
    },
    
    // Verification
    isVerified: {
      type: Boolean,
      default: true // Auto-verified if linked to booking
    },
    
    // Hotel response
    response: {
      text: { type: String, default: "" },
      respondedAt: { type: Date },
      respondedBy: { type: String, default: "" }
    },
    
    // Helpful votes
    helpfulCount: {
      type: Number,
      default: 0
    },
    
    // Status
    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Ensure one review per booking
reviewSchema.index({ booking: 1 }, { unique: true });

// Index for hotel reviews
reviewSchema.index({ hotel: 1, createdAt: -1 });
reviewSchema.index({ user: 1 });

// Calculate overall rating from detailed ratings
reviewSchema.pre("save", function(next) {
  if (this.isModified("ratings")) {
    const { cleanliness, comfort, location, facilities, staff, valueForMoney } = this.ratings;
    this.overallRating = Number(
      ((cleanliness + comfort + location + facilities + staff + valueForMoney) / 6).toFixed(1)
    );
  }
  next();
});

const Review = mongoose.model("Review", reviewSchema);
module.exports = Review;
