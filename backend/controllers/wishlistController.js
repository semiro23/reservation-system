const Wishlist = require("../models/Wishlist");

// Get user's wishlist
exports.get = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id })
      .populate("hotels", "name location pricePerNight images starRating rating");

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, hotels: [] });
    }

    return res.json(wishlist);
  } catch (err) {
    console.error("Wishlist get error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Add hotel to wishlist
exports.add = async (req, res) => {
  try {
    const { hotelId } = req.body;

    let wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, hotels: [hotelId] });
    } else {
      if (wishlist.hotels.includes(hotelId)) {
        return res.status(400).json({ message: "Hotel already in wishlist" });
      }
      wishlist.hotels.push(hotelId);
      await wishlist.save();
    }

    await wishlist.populate("hotels", "name location pricePerNight images starRating rating");

    return res.json(wishlist);
  } catch (err) {
    console.error("Wishlist add error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Remove hotel from wishlist
exports.remove = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.hotels = wishlist.hotels.filter(id => id.toString() !== hotelId);
    await wishlist.save();

    await wishlist.populate("hotels", "name location pricePerNight images starRating rating");

    return res.json(wishlist);
  } catch (err) {
    console.error("Wishlist remove error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Clear wishlist
exports.clear = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.hotels = [];
    await wishlist.save();

    return res.json(wishlist);
  } catch (err) {
    console.error("Wishlist clear error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
