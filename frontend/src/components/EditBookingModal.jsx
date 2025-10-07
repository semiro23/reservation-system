import React, { useState } from "react";
import { updateBooking } from "../services/bookings";

export default function EditBookingModal({ booking, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    checkIn: booking.checkIn.split("T")[0],
    checkOut: booking.checkOut.split("T")[0],
    guests: booking.guests,
    rooms: booking.rooms,
    specialRequests: booking.specialRequests || ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await updateBooking(booking._id, formData);
      alert("Booking updated successfully!");
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
        <div className="card">
          <div className="card-body">
            <h3 className="text-2xl font-bold mb-4">Edit Booking</h3>
            <p className="text-gray-600 mb-4">
              Hotel: <strong>{booking.hotel?.name}</strong>
            </p>

            {error && <div className="alert alert-error mb-4">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block font-semibold mb-1">Check-in Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.checkIn}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block font-semibold mb-1">Check-out Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.checkOut}
                  onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  required
                />
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Guests</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Rooms</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={formData.rooms}
                    onChange={(e) => setFormData({ ...formData, rooms: parseInt(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-1">Special Requests</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Any special requests?"
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
                  {loading ? "Updating..." : "Update Booking"}
                </button>
                <button type="button" onClick={onClose} className="btn btn-outline" disabled={loading}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
