import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { listHotels } from "../services/hotels";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import BrowsePropertyType from "../components/BrowsePropertyType";
import ExploreDestinations from "../components/ExploreDestinations";
import HotelsGuestsLove from "../components/HotelsGuestsLove";
import HotelCard from "../components/HotelCard";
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
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar onLogout={logout} />
      
      <div style={{ marginLeft: '250px', flex: 1 }}>
        <Hero user={user} filters={filters} setFilters={setFilters} onSearch={fetchHotels} />
        <ExploreDestinations />
        <HotelsGuestsLove />
        
        <main style={{ backgroundColor: '#f5f5f5' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {loading && (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <div style={{ 
                display: 'inline-block',
                width: '50px',
                height: '50px',
                border: '5px solid #f3f3f3',
                borderTop: '5px solid #3498db',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <p style={{ marginTop: '20px', color: '#666' }}>Loading hotels...</p>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {!loading && !error && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  {hotels.length} properties found
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Sort by:</span>
                  <select className="border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500">
                    <option>Our top picks</option>
                    <option>Price (lowest first)</option>
                    <option>Best reviewed</option>
                    <option>Star rating</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-4">
                {hotels.map(hotel => (
                  <div key={hotel._id}>
                    <HotelCard hotel={hotel} onBook={handleBookHotel} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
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
    </div>
  );
}
