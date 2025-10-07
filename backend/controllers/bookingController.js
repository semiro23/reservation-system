const { validationResult } = require("express-validator");
const Booking = require("../models/Booking");
const Hotel = require("../models/Hotel");

// Helper function to calculate number of nights
const calculateNights = (checkIn, checkOut) => {
  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
  return Math.ceil((checkOut - checkIn) / oneDay);
};

// Helper function to check room availability
const checkAvailability = async (hotelId, checkIn, checkOut, requestedRooms) => {
  try {
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) return false;

    // Find overlapping bookings
    const overlappingBookings = await Booking.find({
      hotel: hotelId,
      status: { $in: ["pending", "confirmed"] },
      $or: [
        { checkIn: { $lt: checkOut }, checkOut: { $gt: checkIn } }
      ]
    });

    // Calculate total booked rooms
    const bookedRooms = overlappingBookings.reduce((sum, booking) => sum + booking.rooms, 0);
    const availableRooms = hotel.rooms - bookedRooms;

    return availableRooms >= requestedRooms;
  } catch (err) {
    console.error("Availability check error:", err);
    return false;
  }
};

// Export availability check for use in other controllers
exports.checkAvailability = async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, rooms } = req.query;

    if (!hotelId || !checkIn || !checkOut || !rooms) {
      return res.status(400).json({ message: "Missing required parameters" });
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    const isAvailable = await checkAvailability(hotelId, checkInDate, checkOutDate, parseInt(rooms));

    return res.json({ available: isAvailable });
  } catch (err) {
    console.error("Check availability error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation error", details: errors.array() });
  }

  try {
    const { hotelId, checkIn, checkOut, guests, rooms, specialRequests } = req.body;
    
    // Verify hotel exists
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    
    if (checkOutDate <= checkInDate) {
      return res.status(400).json({ message: "Check-out date must be after check-in date" });
    }

    if (checkInDate < new Date()) {
      return res.status(400).json({ message: "Check-in date cannot be in the past" });
    }

    // Check availability
    const isAvailable = await checkAvailability(hotelId, checkInDate, checkOutDate, rooms);
    if (!isAvailable) {
      return res.status(400).json({ message: "Not enough rooms available for selected dates" });
    }

    // Calculate total price
    const nights = calculateNights(checkInDate, checkOutDate);
    const totalPrice = nights * hotel.pricePerNight * rooms;

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      hotel: hotelId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      rooms,
      totalPrice,
      specialRequests: specialRequests || ""
    });

    // Populate the booking with hotel details
    await booking.populate("hotel", "name location pricePerNight images");
    await booking.populate("user", "name email");

    return res.status(201).json(booking);
  } catch (err) {
    console.error("Booking create error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.list = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("hotel", "name location pricePerNight images")
      .sort({ createdAt: -1 });
    
    return res.json({ items: bookings, total: bookings.length });
  } catch (err) {
    console.error("Booking list error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getOne = async (req, res) => {
  try {
    const booking = await Booking.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    }).populate("hotel", "name location pricePerNight images amenities description");
    
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    
    return res.json(booking);
  } catch (err) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation error", details: errors.array() });
  }

  try {
    const { checkIn, checkOut, guests, rooms, specialRequests } = req.body;
    
    const booking = await Booking.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    });
    
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Only allow updates for pending bookings
    if (booking.status !== "pending") {
      return res.status(400).json({ message: "Cannot update confirmed or completed bookings" });
    }

    // Update booking fields
    if (checkIn) booking.checkIn = new Date(checkIn);
    if (checkOut) booking.checkOut = new Date(checkOut);
    if (guests) booking.guests = guests;
    if (rooms) booking.rooms = rooms;
    if (specialRequests !== undefined) booking.specialRequests = specialRequests;

    // Recalculate total price if dates or rooms changed
    if (checkIn || checkOut || rooms) {
      const hotel = await Hotel.findById(booking.hotel);
      const nights = calculateNights(booking.checkIn, booking.checkOut);
      booking.totalPrice = nights * hotel.pricePerNight * booking.rooms;
    }

    await booking.save();
    await booking.populate("hotel", "name location pricePerNight images");

    return res.json(booking);
  } catch (err) {
    console.error("Booking update error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.cancel = async (req, res) => {
  try {
    const booking = await Booking.findOne({ 
      _id: req.params.id, 
      user: req.user.id 
    });
    
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    if (booking.status === "completed") {
      return res.status(400).json({ message: "Cannot cancel completed booking" });
    }

    booking.status = "cancelled";
    await booking.save();

    return res.json({ message: "Booking cancelled successfully", booking });
  } catch (err) {
    console.error("Booking cancel error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
