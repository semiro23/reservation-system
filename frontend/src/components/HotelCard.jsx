import React from "react";
import { useNavigate } from "react-router-dom";

export default function HotelCard({ hotel, onBook }) {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white rounded border border-gray-300 hover:shadow-xl transition-shadow duration-200 overflow-hidden flex flex-col md:flex-row">
      {/* Hotel Image */}
      <div className="relative w-full md:w-72 h-48 md:h-56 flex-shrink-0">
        {hotel.images && hotel.images.length > 0 ? (
          <img 
            src={hotel.images[0]} 
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <span className="text-6xl opacity-70">🏨</span>
          </div>
        )}
      </div>

      {/* Hotel Info */}
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            {/* Property Type & Stars */}
            <div className="flex items-center gap-2 mb-1">
              {hotel.starRating && (
                <div className="flex items-center gap-0.5">
                  {[...Array(hotel.starRating)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
              )}
              {hotel.propertyType && (
                <span className="text-xs font-semibold text-gray-600 uppercase">
                  {hotel.propertyType}
                </span>
              )}
            </div>
            
            {/* Hotel Name */}
            <h3 
              onClick={() => navigate(`/hotel/${hotel._id}`)}
              className="text-xl font-bold text-blue-700 hover:text-blue-900 cursor-pointer mb-1"
            >
              {hotel.name}
            </h3>
            
            {/* Location */}
            <p className="text-sm text-blue-600 hover:underline cursor-pointer mb-2">
              {hotel.location}
            </p>
            
            {/* Description */}
            <p className="text-sm text-gray-700 mb-3 line-clamp-2">
              {hotel.description}
            </p>
            
            {/* Amenities */}
            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {hotel.amenities.slice(0, 4).map((amenity, index) => (
                  <span 
                    key={index}
                    className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded"
                  >
                    ✓ {amenity}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {/* Rating Badge */}
          {hotel.rating && hotel.rating.average > 0 && (
            <div className="ml-4 flex-shrink-0">
              <div className="bg-blue-900 text-white px-2 py-1 rounded-t text-center">
                <div className="text-xs font-semibold">Excellent</div>
              </div>
              <div className="bg-blue-700 text-white px-3 py-2 rounded-b text-center">
                <div className="text-2xl font-bold">{hotel.rating.average}</div>
              </div>
            </div>
          )}
        </div>
        
        {/* Bottom Section */}
        <div className="mt-auto pt-3 border-t border-gray-200 flex justify-between items-end">
          <div className="text-sm text-gray-600">
            <p className="mb-1">
              <span className="text-green-700 font-semibold">✓</span> Free cancellation
            </p>
            <p>
              <span className="text-green-700 font-semibold">✓</span> No prepayment needed
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-xs text-gray-500 line-through mb-1">
              ${Math.round(hotel.pricePerNight * 1.2)}
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${hotel.pricePerNight}
            </div>
            <div className="text-xs text-gray-600 mb-2">
              Includes taxes and fees
            </div>
            <button 
              onClick={() => onBook?.(hotel)} 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded transition-colors"
            >
              See availability
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}



