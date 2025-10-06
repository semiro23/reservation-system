import React from "react";

export default function Hero({ user, filters, setFilters, onSearch }){
  return (
    <section className="hero">
      <div className="container">
        <h1>Find and book the perfect hotel</h1>
        <p>Welcome back, {user?.name}! Discover amazing places to stay.</p>
        
        <div className="card" style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="form-group">
              <label className="form-label">📍 Location</label>
              <input 
                className="form-input"
                placeholder="Where are you going?" 
                value={filters.location} 
                onChange={e => setFilters({...filters, location: e.target.value})} 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">💰 Min Price</label>
              <input 
                className="form-input"
                placeholder="Min" 
                type="number" 
                value={filters.min} 
                onChange={e => setFilters({...filters, min: e.target.value})} 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">💰 Max Price</label>
              <input 
                className="form-input"
                placeholder="Max" 
                type="number" 
                value={filters.max} 
                onChange={e => setFilters({...filters, max: e.target.value})} 
              />
            </div>
            
            <div className="form-group">
              <button 
                onClick={onSearch} 
                className="btn btn-primary btn-lg"
                style={{ width: "100%" }}
              >
                🔍 Search Hotels
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



