import React, { useState } from "react";
import { createBooking } from "../services/bookings";

export default function BookingModal({ hotel, isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    rooms: 1,
    specialRequests: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "number" ? parseInt(value) : value
    }));
  };

  const calculateTotal = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    
    const checkIn = new Date(form.checkIn);
    const checkOut = new Date(form.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
    return nights * hotel.pricePerNight * form.rooms;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const bookingData = {
        hotelId: hotel._id,
        ...form,
        checkIn: new Date(form.checkIn).toISOString(),
        checkOut: new Date(form.checkOut).toISOString()
      };

      await createBooking(bookingData);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err?.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const total = calculateTotal();

  return (
    <div className="modal-overlay">
      <div className="modal-content p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Book {hotel.name}</h2>
          <button 
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-600"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">📅 Check-in Date</label>
            <input
              className="form-input"
              type="date"
              name="checkIn"
              value={form.checkIn}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">📅 Check-out Date</label>
            <input
              className="form-input"
              type="date"
              name="checkOut"
              value={form.checkOut}
              onChange={handleChange}
              min={form.checkIn || new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="form-group">
              <label className="form-label">👥 Guests</label>
              <input
                className="form-input"
                type="number"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">🛏️ Rooms</label>
              <input
                className="form-input"
                type="number"
                name="rooms"
                value={form.rooms}
                onChange={handleChange}
                min="1"
                max={hotel.rooms}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">💬 Special Requests (Optional)</label>
            <textarea
              className="form-input form-textarea"
              name="specialRequests"
              value={form.specialRequests}
              onChange={handleChange}
              rows="3"
              placeholder="Any special requests or requirements..."
            />
          </div>

          {total > 0 && (
            <div className="card mb-4">
              <div className="card-body">
                <h4 className="font-semibold mb-4">💰 Booking Summary</h4>
                <div className="flex justify-between mb-2">
                  <span>Price per night:</span>
                  <span>${hotel.pricePerNight}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Nights:</span>
                  <span>{Math.ceil((new Date(form.checkOut) - new Date(form.checkIn)) / (1000 * 60 * 60 * 24))}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Rooms:</span>
                  <span>{form.rooms}</span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary-color">${total}</span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="alert alert-error mb-4">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || total <= 0}
              className="btn btn-primary flex-1"
            >
              {loading ? (
                <>
                  <span className="spinner mr-2"></span>
                  Booking...
                </>
              ) : (
                "Confirm Booking"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
