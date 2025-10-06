import React from "react";
import HotelCard from "./HotelCard";

export default function HotelsGrid({ hotels, onBook }){
  if (!hotels?.length) {
    return (
      <div className="text-center py-12">
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🏨</div>
        <h3 className="text-xl font-semibold mb-2">No hotels found</h3>
        <p className="text-gray-600">Try adjusting your search criteria to find more options.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {hotels.map(hotel => (
        <HotelCard key={hotel._id} hotel={hotel} onBook={onBook} />
      ))}
    </div>
  );
}



