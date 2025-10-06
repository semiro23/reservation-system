const { validationResult } = require("express-validator");
const Hotel = require("../models/Hotel");

exports.list = async (req, res) => {
  try {
    const { location, min, max } = req.query;
    const filter = {};
    if (location) filter.location = new RegExp(location, "i");
    if (min || max) filter.pricePerNight = {};
    if (min) filter.pricePerNight.$gte = Number(min);
    if (max) filter.pricePerNight.$lte = Number(max);

    const items = await Hotel.find(filter).sort({ createdAt: -1 });
    return res.json({ items, total: items.length });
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


