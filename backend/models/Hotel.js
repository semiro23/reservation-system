const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    
    // Property details
    propertyType: { 
      type: String, 
      enum: ["hotel", "apartment", "resort", "villa", "hostel", "guesthouse", "motel", "lodge"],
      default: "hotel"
    },
    starRating: { 
      type: Number, 
      min: 1, 
      max: 5, 
      default: 3 
    },
    
    // Address information
    address: {
      street: { type: String, default: "" },
      city: { type: String, required: true },
      state: { type: String, default: "" },
      country: { type: String, required: true },
      postalCode: { type: String, default: "" },
      coordinates: {
        latitude: { type: Number, default: 0 },
        longitude: { type: Number, default: 0 }
      }
    },
    
    // Legacy location field for backward compatibility
    location: { type: String, required: true, trim: true },
    
    // Contact information
    contact: {
      phone: { type: String, default: "" },
      email: { type: String, default: "" }
    },
    
    // Pricing and rooms
    pricePerNight: { type: Number, required: true, min: 0 },
    rooms: { type: Number, required: true, min: 1 },
    
    // Amenities and facilities
    amenities: { type: [String], default: [] },
    popularFacilities: {
      freeWifi: { type: Boolean, default: false },
      freeParking: { type: Boolean, default: false },
      pool: { type: Boolean, default: false },
      spa: { type: Boolean, default: false },
      restaurant: { type: Boolean, default: false },
      gym: { type: Boolean, default: false },
      airportShuttle: { type: Boolean, default: false },
      petFriendly: { type: Boolean, default: false },
      familyRooms: { type: Boolean, default: false },
      nonSmokingRooms: { type: Boolean, default: false }
    },
    
    // Images
    images: { type: [String], default: [] },
    
    // Check-in/out times
    checkInTime: { type: String, default: "14:00" },
    checkOutTime: { type: String, default: "12:00" },
    
    // Cancellation policy
    cancellationPolicy: {
      type: { 
        type: String, 
        enum: ["flexible", "moderate", "strict", "non-refundable"],
        default: "moderate"
      },
      description: { type: String, default: "" },
      freeCancellationDays: { type: Number, default: 1 } // Days before check-in
    },
    
    // Ratings and reviews
    rating: {
      average: { type: Number, default: 0, min: 0, max: 10 },
      count: { type: Number, default: 0 },
      breakdown: {
        cleanliness: { type: Number, default: 0 },
        comfort: { type: Number, default: 0 },
        location: { type: Number, default: 0 },
        facilities: { type: Number, default: 0 },
        staff: { type: Number, default: 0 },
        valueForMoney: { type: Number, default: 0 }
      }
    },
    
    // Featured/promoted
    isFeatured: { type: Boolean, default: false },
    
    // Availability
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

// Index for location-based searches
hotelSchema.index({ "address.city": 1, "address.country": 1 });
hotelSchema.index({ starRating: 1, "rating.average": -1 });
hotelSchema.index({ pricePerNight: 1 });

const Hotel = mongoose.model("Hotel", hotelSchema);
module.exports = Hotel;


