const { validationResult } = require("express-validator");
const Hotel = require("../models/Hotel");

exports.list = async (req, res) => {
  try {
    const { 
      location, 
      city,
      country,
      min, 
      max, 
      starRating,
      propertyType,
      minRating,
      amenities,
      freeWifi,
      freeParking,
      pool,
      petFriendly,
      sort = "-rating.average",
      page = 1,
      limit = 20
    } = req.query;

    const filter = { isActive: true };

    // Location filters
    if (location) filter.location = new RegExp(location, "i");
    if (city) filter["address.city"] = new RegExp(city, "i");
    if (country) filter["address.country"] = new RegExp(country, "i");

    // Price range
    if (min || max) {
      filter.pricePerNight = {};
      if (min) filter.pricePerNight.$gte = Number(min);
      if (max) filter.pricePerNight.$lte = Number(max);
    }

    // Star rating
    if (starRating) {
      const stars = Array.isArray(starRating) ? starRating : [starRating];
      filter.starRating = { $in: stars.map(Number) };
    }

    // Property type
    if (propertyType) {
      const types = Array.isArray(propertyType) ? propertyType : [propertyType];
      filter.propertyType = { $in: types };
    }

    // Minimum guest rating
    if (minRating) {
      filter["rating.average"] = { $gte: Number(minRating) };
    }

    // Amenities
    if (amenities) {
      const amenityList = Array.isArray(amenities) ? amenities : [amenities];
      filter.amenities = { $all: amenityList };
    }

    // Popular facilities
    if (freeWifi === "true") filter["popularFacilities.freeWifi"] = true;
    if (freeParking === "true") filter["popularFacilities.freeParking"] = true;
    if (pool === "true") filter["popularFacilities.pool"] = true;
    if (petFriendly === "true") filter["popularFacilities.petFriendly"] = true;

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const items = await Hotel.find(filter)
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Hotel.countDocuments(filter);

    return res.json({ 
      items, 
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    console.error("Hotel list error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getOne = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });
    return res.json(hotel);
  } catch (err) {
    return res.status(400).json({ message: "Invalid id" });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", details: errors.array() });
  try {
    const hotel = await Hotel.create(req.body);
    return res.status(201).json(hotel);
  } catch (err) {
    console.error("Hotel create error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validation error", details: errors.array() });
  try {
    const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });
    return res.json(hotel);
  } catch (err) {
    return res.status(400).json({ message: "Invalid id" });
  }
};

exports.remove = async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });
    return res.json({ message: "Deleted" });
  } catch (err) {
    return res.status(400).json({ message: "Invalid id" });
  }
};


