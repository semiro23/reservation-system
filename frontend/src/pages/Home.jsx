import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { listHotels } from "../services/hotels";
import Header from "../components/Header";
import Hero from "../components/Hero";
import HotelsGrid from "../components/HotelsGrid";
import BookingModal from "../components/BookingModal";

export default function Home(){
  const { user, logout } = useContext(AuthContext);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ location: "", min: "", max: "" });
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const fetchHotels = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.min) params.min = Number(filters.min);
      if (filters.max) params.max = Number(filters.max);
      const data = await listHotels(params);
      setHotels(data.items || []);
    } catch (e) {
      setError("Failed to load hotels");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHotels(); }, []);

  const handleBookHotel = (hotel) => {
    setSelectedHotel(hotel);
    setShowBookingModal(true);
  };

  const handleBookingSuccess = () => {
    alert("Booking successful! You can view your bookings in your profile.");
    setShowBookingModal(false);
    setSelectedHotel(null);
  };

  return (
    <div>
      <Header onLogout={logout} />
      <Hero user={user} filters={filters} setFilters={setFilters} onSearch={fetchHotels} />
      
      <main className="container py-8">
        {loading && (
          <div className="text-center py-12">
            <div className="spinner" style={{ margin: "0 auto 1rem" }}></div>
            <p className="text-gray-600">Loading hotels...</p>
          </div>
        )}
        
        {error && (
          <div className="alert alert-error">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Available Hotels</h2>
              <p className="text-gray-600">{hotels.length} hotels found</p>
            </div>
            <HotelsGrid hotels={hotels} onBook={handleBookHotel} />
          </>
        )}
      </main>
      
      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
          isOpen={showBookingModal}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedHotel(null);
          }}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}
