import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getWishlist, removeFromWishlist, clearWishlist } from "../services/wishlist";
import Sidebar from "../components/Sidebar";

export default function Wishlist() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWishlist = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getWishlist();
      setWishlist(data);
    } catch (err) {
      setError("Failed to load wishlist");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (hotelId) => {
    try {
      await removeFromWishlist(hotelId);
      fetchWishlist();
    } catch (err) {
      alert("Failed to remove hotel from wishlist");
    }
  };

  const handleClear = async () => {
    if (!window.confirm("Are you sure you want to clear your entire wishlist?")) {
      return;
    }
    try {
      await clearWishlist();
      fetchWishlist();
    } catch (err) {
      alert("Failed to clear wishlist");
    }
  };

  const handleViewHotel = (hotelId) => {
    navigate(`/hotel/${hotelId}`);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar onLogout={logout} />
      
      <main style={{ marginLeft: '250px', flex: 1, padding: '32px' }}>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          {wishlist && wishlist.hotels && wishlist.hotels.length > 0 && (
            <button onClick={handleClear} className="btn btn-outline-danger">
              Clear All
            </button>
          )}
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="spinner" style={{ margin: "0 auto 1rem" }}></div>
            <p className="text-gray-600">Loading wishlist...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading && !error && wishlist && (
          <>
            {wishlist.hotels.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">Your wishlist is empty</p>
                <button onClick={() => navigate("/")} className="btn btn-primary">
                  Browse Hotels
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.hotels.map((hotel) => (
                  <div key={hotel._id} className="card">
                    {hotel.images && hotel.images.length > 0 && (
                      <img
                        src={hotel.images[0]}
                        alt={hotel.name}
                        className="card-img-top"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                    )}
                    <div className="card-body">
                      <h3 className="card-title">{hotel.name}</h3>
                      <p className="text-gray-600">
                        <i className="bi bi-geo-alt"></i> {hotel.location}
                      </p>
                      
                      {hotel.starRating && (
                        <div className="mb-2">
                          {"⭐".repeat(hotel.starRating)}
                        </div>
                      )}
                      
                      {hotel.rating && hotel.rating.average > 0 && (
                        <div className="mb-2">
                          <span className="badge bg-primary">
                            {hotel.rating.average}/10
                          </span>
                        </div>
                      )}
                      
                      <p className="text-xl font-bold text-primary mb-3">
                        ${hotel.pricePerNight}/night
                      </p>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewHotel(hotel._id)}
                          className="btn btn-primary flex-1"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => handleRemove(hotel._id)}
                          className="btn btn-outline-danger"
                          title="Remove from wishlist"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
