import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getHotel } from "../services/hotels";
import { getHotelReviews } from "../services/reviews";
import { addToWishlist, removeFromWishlist, getWishlist } from "../services/wishlist";
import Header from "../components/Header";
import BookingModal from "../components/BookingModal";

export default function HotelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  
  const [hotel, setHotel] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    fetchHotelData();
    checkWishlist();
  }, [id]);

  const fetchHotelData = async () => {
    setLoading(true);
    setError("");
    try {
      const hotelData = await getHotel(id);
      setHotel(hotelData);
      
      const reviewsData = await getHotelReviews(id);
      setReviews(reviewsData.items || []);
    } catch (err) {
      setError("Failed to load hotel details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkWishlist = async () => {
    try {
      const wishlistData = await getWishlist();
      const inWishlist = wishlistData.hotels.some(h => h._id === id);
      setIsInWishlist(inWishlist);
    } catch (err) {
      console.error("Failed to check wishlist:", err);
    }
  };

  const handleWishlistToggle = async () => {
    try {
      if (isInWishlist) {
        await removeFromWishlist(id);
        setIsInWishlist(false);
      } else {
        await addToWishlist(id);
        setIsInWishlist(true);
      }
    } catch (err) {
      alert("Failed to update wishlist");
    }
  };

  const handleBookingSuccess = () => {
    alert("Booking successful!");
    setShowBookingModal(false);
  };

  if (loading) {
    return (
      <div>
        <Header onLogout={logout} />
        <div className="container py-8 text-center">
          <div className="spinner" style={{ margin: "0 auto 1rem" }}></div>
          <p>Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div>
        <Header onLogout={logout} />
        <div className="container py-8">
          <div className="alert alert-error">{error || "Hotel not found"}</div>
          <button onClick={() => navigate("/")} className="btn btn-primary">
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header onLogout={logout} />
      
      <main className="container py-8">
        {/* Back button */}
        <button onClick={() => navigate("/")} className="btn btn-outline mb-4">
          <i className="bi bi-arrow-left"></i> Back to Hotels
        </button>

        {/* Hotel Images */}
        {hotel.images && hotel.images.length > 0 && (
          <div className="mb-6">
            <img
              src={hotel.images[0]}
              alt={hotel.name}
              style={{ width: "100%", maxHeight: "400px", objectFit: "cover", borderRadius: "8px" }}
            />
          </div>
        )}

        {/* Hotel Info */}
        <div className="row mb-6">
          <div className="col-md-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{hotel.name}</h1>
                <p className="text-gray-600 text-lg">
                  <i className="bi bi-geo-alt"></i> {hotel.location}
                </p>
              </div>
              <button
                onClick={handleWishlistToggle}
                className={`btn ${isInWishlist ? "btn-danger" : "btn-outline"}`}
                title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <i className={`bi bi-heart${isInWishlist ? "-fill" : ""}`}></i>
              </button>
            </div>

            {hotel.starRating && (
              <div className="mb-3">
                {"⭐".repeat(hotel.starRating)}
                <span className="text-gray-600 ml-2">{hotel.propertyType || "Hotel"}</span>
              </div>
            )}

            {hotel.rating && hotel.rating.average > 0 && (
              <div className="mb-4">
                <span className="badge bg-primary text-xl px-3 py-2">
                  {hotel.rating.average}/10
                </span>
                <span className="text-gray-600 ml-2">
                  ({hotel.rating.count} {hotel.rating.count === 1 ? "review" : "reviews"})
                </span>
              </div>
            )}

            <p className="text-gray-700 mb-4">{hotel.description}</p>

            {/* Amenities */}
            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {hotel.amenities.map((amenity, idx) => (
                    <span key={idx} className="badge bg-secondary">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Facilities */}
            {hotel.popularFacilities && (
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-2">Popular Facilities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {hotel.popularFacilities.freeWifi && <p>✓ Free WiFi</p>}
                  {hotel.popularFacilities.freeParking && <p>✓ Free Parking</p>}
                  {hotel.popularFacilities.pool && <p>✓ Swimming Pool</p>}
                  {hotel.popularFacilities.spa && <p>✓ Spa</p>}
                  {hotel.popularFacilities.restaurant && <p>✓ Restaurant</p>}
                  {hotel.popularFacilities.gym && <p>✓ Gym</p>}
                  {hotel.popularFacilities.airportShuttle && <p>✓ Airport Shuttle</p>}
                  {hotel.popularFacilities.petFriendly && <p>✓ Pet Friendly</p>}
                </div>
              </div>
            )}
          </div>

          {/* Booking Card */}
          <div className="col-md-4">
            <div className="card sticky-top" style={{ top: "20px" }}>
              <div className="card-body">
                <h3 className="text-3xl font-bold text-primary mb-3">
                  ${hotel.pricePerNight}
                  <span className="text-base font-normal text-gray-600">/night</span>
                </h3>
                <p className="text-gray-600 mb-3">
                  {hotel.rooms} rooms available
                </p>
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="btn btn-primary w-full mb-2"
                >
                  Book Now
                </button>
                <p className="text-sm text-gray-500 text-center">
                  Check-in: {hotel.checkInTime || "14:00"}<br />
                  Check-out: {hotel.checkOutTime || "12:00"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Guest Reviews</h2>
          
          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review._id} className="card">
                  <div className="card-body">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">{review.title}</h4>
                        <p className="text-sm text-gray-600">
                          by {review.user?.name || "Anonymous"} • {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="badge bg-primary">
                        {review.overallRating}/10
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{review.comment}</p>
                    
                    {review.ratings && (
                      <div className="text-sm text-gray-600">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          <span>Cleanliness: {review.ratings.cleanliness}/10</span>
                          <span>Comfort: {review.ratings.comfort}/10</span>
                          <span>Location: {review.ratings.location}/10</span>
                          <span>Facilities: {review.ratings.facilities}/10</span>
                          <span>Staff: {review.ratings.staff}/10</span>
                          <span>Value: {review.ratings.valueForMoney}/10</span>
                        </div>
                      </div>
                    )}
                    
                    {review.travelType && (
                      <p className="text-sm text-gray-500 mt-2">
                        Travel type: {review.travelType}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          hotel={hotel}
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}
