import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { listHotels } from "../services/hotels";
import api from "../services/api";
import Header from "../components/Header";

export default function AdminHotels() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingHotel, setEditingHotel] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listHotels();
      setHotels(data.items || []);
    } catch (err) {
      setError("Failed to load hotels");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (hotelId) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) {
      return;
    }
    try {
      await api.delete(`/hotels/${hotelId}`);
      alert("Hotel deleted successfully");
      fetchHotels();
    } catch (err) {
      alert("Failed to delete hotel");
    }
  };

  const handleEdit = (hotel) => {
    setEditingHotel(hotel);
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingHotel(null);
    setShowForm(true);
  };

  return (
    <div>
      <Header onLogout={logout} />
      
      <main className="container py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Hotel Management</h1>
          <button onClick={handleCreate} className="btn btn-primary">
            <i className="bi bi-plus-circle"></i> Add New Hotel
          </button>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="spinner" style={{ margin: "0 auto 1rem" }}></div>
            <p>Loading hotels...</p>
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Price/Night</th>
                  <th>Rooms</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((hotel) => (
                  <tr key={hotel._id}>
                    <td>{hotel.name}</td>
                    <td>{hotel.location}</td>
                    <td>${hotel.pricePerNight}</td>
                    <td>{hotel.rooms}</td>
                    <td>
                      {hotel.rating?.average > 0 ? (
                        <span className="badge bg-primary">
                          {hotel.rating.average}/10
                        </span>
                      ) : (
                        <span className="text-gray-500">No reviews</span>
                      )}
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/hotel/${hotel._id}`)}
                          className="btn btn-sm btn-outline"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleEdit(hotel)}
                          className="btn btn-sm btn-primary"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(hotel._id)}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <HotelFormModal
            hotel={editingHotel}
            onClose={() => {
              setShowForm(false);
              setEditingHotel(null);
            }}
            onSuccess={() => {
              setShowForm(false);
              setEditingHotel(null);
              fetchHotels();
            }}
          />
        )}
      </main>
    </div>
  );
}

function HotelFormModal({ hotel, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: hotel?.name || "",
    location: hotel?.location || "",
    description: hotel?.description || "",
    pricePerNight: hotel?.pricePerNight || "",
    rooms: hotel?.rooms || "",
    propertyType: hotel?.propertyType || "hotel",
    starRating: hotel?.starRating || 3,
    amenities: hotel?.amenities?.join(", ") || "",
    images: hotel?.images?.join(", ") || ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...formData,
        pricePerNight: parseFloat(formData.pricePerNight),
        rooms: parseInt(formData.rooms),
        starRating: parseInt(formData.starRating),
        amenities: formData.amenities.split(",").map(s => s.trim()).filter(Boolean),
        images: formData.images.split(",").map(s => s.trim()).filter(Boolean)
      };

      if (hotel) {
        await api.put(`/hotels/${hotel._id}`, payload);
        alert("Hotel updated successfully");
      } else {
        await api.post("/hotels", payload);
        alert("Hotel created successfully");
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save hotel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }}>
        <div className="card">
          <div className="card-body">
            <h3 className="text-2xl font-bold mb-4">
              {hotel ? "Edit Hotel" : "Add New Hotel"}
            </h3>

            {error && <div className="alert alert-error mb-4">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="block font-semibold mb-1">Hotel Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block font-semibold mb-1">Location *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="City, Country"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Price per Night *</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    step="0.01"
                    value={formData.pricePerNight}
                    onChange={(e) => setFormData({ ...formData, pricePerNight: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Rooms Available *</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={formData.rooms}
                    onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Property Type</label>
                  <select
                    className="form-control"
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  >
                    <option value="hotel">Hotel</option>
                    <option value="apartment">Apartment</option>
                    <option value="resort">Resort</option>
                    <option value="villa">Villa</option>
                    <option value="hostel">Hostel</option>
                    <option value="guesthouse">Guesthouse</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="block font-semibold mb-1">Star Rating</label>
                  <select
                    className="form-control"
                    value={formData.starRating}
                    onChange={(e) => setFormData({ ...formData, starRating: e.target.value })}
                  >
                    <option value="1">1 Star</option>
                    <option value="2">2 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="5">5 Stars</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="block font-semibold mb-1">Amenities (comma separated)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="WiFi, Pool, Gym, Restaurant"
                  value={formData.amenities}
                  onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                />
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-1">Image URLs (comma separated)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
                  {loading ? "Saving..." : hotel ? "Update Hotel" : "Create Hotel"}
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
