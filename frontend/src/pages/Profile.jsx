import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { listBookings, cancelBooking } from "../services/bookings";
import Sidebar from "../components/Sidebar";
import ReviewForm from "../components/ReviewForm";
import EditBookingModal from "../components/EditBookingModal";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviewingBooking, setReviewingBooking] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listBookings();
      setBookings(data.items || []);
    } catch (err) {
      setError("Failed to load bookings");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    try {
      await cancelBooking(bookingId);
      fetchBookings();
      alert("Booking cancelled successfully");
    } catch (err) {
      alert("Failed to cancel booking");
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-success";
      case "pending":
        return "bg-warning";
      case "cancelled":
        return "bg-danger";
      case "completed":
        return "bg-info";
      default:
        return "bg-secondary";
    }
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights;
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar onLogout={logout} />
      
      <main style={{ marginLeft: '250px', flex: 1, padding: '32px' }}>
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 mb-4">
            <div className="card">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-3">My Account</h3>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold">{user?.name}</p>
                </div>
                <div className="mb-3">
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold">{user?.email}</p>
                </div>
                <hr />
                <nav className="flex flex-col gap-2">
                  <button className="btn btn-primary w-full text-left">
                    My Bookings
                  </button>
                  <button
                    onClick={() => navigate("/wishlist")}
                    className="btn btn-outline w-full text-left"
                  >
                    My Wishlist
                  </button>
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-md-9">
            <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

            {loading && (
              <div className="text-center py-12">
                <div className="spinner" style={{ margin: "0 auto 1rem" }}></div>
                <p className="text-gray-600">Loading bookings...</p>
              </div>
            )}

            {error && (
              <div className="alert alert-error">
                <strong>Error:</strong> {error}
              </div>
            )}

            {!loading && !error && (
              <>
                {bookings.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600 text-lg mb-4">You have no bookings yet</p>
                    <button onClick={() => navigate("/")} className="btn btn-primary">
                      Browse Hotels
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking._id} className="card">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-md-3">
                              {booking.hotel?.images && booking.hotel.images.length > 0 && (
                                <img
                                  src={booking.hotel.images[0]}
                                  alt={booking.hotel.name}
                                  style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
                                />
                              )}
                            </div>
                            <div className="col-md-6">
                              <h3 className="text-xl font-semibold mb-2">
                                {booking.hotel?.name || "Hotel"}
                              </h3>
                              <p className="text-gray-600 mb-2">
                                <i className="bi bi-geo-alt"></i> {booking.hotel?.location}
                              </p>
                              <div className="text-sm text-gray-700">
                                <p>
                                  <strong>Check-in:</strong> {new Date(booking.checkIn).toLocaleDateString()}
                                </p>
                                <p>
                                  <strong>Check-out:</strong> {new Date(booking.checkOut).toLocaleDateString()}
                                </p>
                                <p>
                                  <strong>Duration:</strong> {calculateNights(booking.checkIn, booking.checkOut)} nights
                                </p>
                                <p>
                                  <strong>Guests:</strong> {booking.guests} • <strong>Rooms:</strong> {booking.rooms}
                                </p>
                                {booking.specialRequests && (
                                  <p className="mt-2">
                                    <strong>Special Requests:</strong> {booking.specialRequests}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="col-md-3 text-right">
                              <span className={`badge ${getStatusBadgeClass(booking.status)} mb-3`}>
                                {booking.status.toUpperCase()}
                              </span>
                              <p className="text-2xl font-bold text-primary mb-3">
                                ${booking.totalPrice}
                              </p>
                              <p className="text-sm text-gray-600 mb-3">
                                Booked on {new Date(booking.createdAt).toLocaleDateString()}
                              </p>
                              {booking.status === "pending" || booking.status === "confirmed" ? (
                                <div className="space-y-2">
                                  <button
                                    onClick={() => setEditingBooking(booking)}
                                    className="btn btn-outline btn-sm w-full"
                                  >
                                    Edit Booking
                                  </button>
                                  <button
                                    onClick={() => handleCancelBooking(booking._id)}
                                    className="btn btn-outline-danger btn-sm w-full"
                                  >
                                    Cancel Booking
                                  </button>
                                </div>
                              ) : booking.status === "completed" ? (
                                <button
                                  onClick={() => setReviewingBooking(booking)}
                                  className="btn btn-primary btn-sm w-full"
                                >
                                  Write Review
                                </button>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Review Modal */}
        {reviewingBooking && (
          <div className="modal-overlay" onClick={() => setReviewingBooking(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "700px" }}>
              <ReviewForm
                booking={reviewingBooking}
                onSuccess={() => {
                  alert("Review submitted successfully!");
                  setReviewingBooking(null);
                  fetchBookings();
                }}
                onCancel={() => setReviewingBooking(null)}
              />
            </div>
          </div>
        )}

        {/* Edit Booking Modal */}
        {editingBooking && (
          <EditBookingModal
            booking={editingBooking}
            onClose={() => setEditingBooking(null)}
            onSuccess={() => {
              setEditingBooking(null);
              fetchBookings();
            }}
          />
        )}
      </main>
    </div>
  );
}
