import React from "react";

export default function HotelCard({ hotel, onBook }){
  return (
    <div className="card">
      {/* Hotel Image */}
      <div style={{
        height: "200px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontSize: "3rem"
      }}>
        🏨
        {hotel.images && hotel.images.length > 0 ? (
          <img 
            src={hotel.images[0]} 
            alt={hotel.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        ) : (
          <div style={{ fontSize: "4rem", opacity: 0.7 }}>🏨</div>
        )}
      </div>

      {/* Hotel Info */}
      <div className="card-body">
        <h3 className="text-lg font-semibold mb-2">{hotel.name}</h3>
        <p className="text-gray-600 mb-2 flex items-center gap-2">
          📍 {hotel.location}
        </p>
        <p className="text-lg font-bold text-primary-color mb-3">
          ${hotel.pricePerNight}/night
        </p>
        <p className="text-gray-600 text-sm mb-4" style={{ minHeight: "40px" }}>
          {hotel.description || "Experience comfort and luxury at this beautiful hotel."}
        </p>
        
        {/* Amenities */}
        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {hotel.amenities.slice(0, 3).map((amenity, index) => (
                <span 
                  key={index}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  {amenity}
                </span>
              ))}
              {hotel.amenities.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{hotel.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
        
        {/* Rooms Available */}
        <div className="text-sm text-gray-500 mb-4">
          🛏️ {hotel.rooms} rooms available
        </div>

        <button 
          onClick={() => onBook?.(hotel)} 
          className="btn btn-primary"
          style={{ width: "100%" }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}



