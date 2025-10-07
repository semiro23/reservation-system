import React from "react";

export default function Hero({ user, filters, setFilters, onSearch }) {
  return (
    <section style={{ backgroundColor: '#1e40af', color: 'white', padding: '24px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
            Find your next stay
          </h1>
          <p style={{ fontSize: '18px', color: '#bfdbfe' }}>
            Search deals on hotels, homes, and much more...
          </p>
        </div>
        
        {/* Search Box */}
        <div style={{ backgroundColor: '#fbbf24', borderRadius: '8px', padding: '4px', maxWidth: '1000px', margin: '0 auto', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '6px', padding: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
              {/* Location Input */}
              <div className="md:col-span-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Where are you going?
                </label>
                <div style={{ position: 'relative' }}>
                  <svg style={{ 
                    position: 'absolute', 
                    left: '12px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    width: '20px', 
                    height: '20px', 
                    color: '#9ca3af' 
                  }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input 
                    style={{
                      width: '100%',
                      paddingLeft: '40px',
                      paddingRight: '16px',
                      paddingTop: '12px',
                      paddingBottom: '12px',
                      border: '2px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '16px',
                      fontWeight: '500',
                      color: '#111827'
                    }}
                    placeholder="City, hotel, or destination" 
                    value={filters.location} 
                    onChange={e => setFilters({...filters, location: e.target.value})} 
                  />
                </div>
              </div>
              
              {/* Price Range */}
              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price per night
                </label>
                <div className="flex gap-2">
                  <input 
                    className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:border-blue-500 focus:outline-none text-gray-900"
                    placeholder="Min" 
                    type="number" 
                    value={filters.min} 
                    onChange={e => setFilters({...filters, min: e.target.value})} 
                  />
                  <input 
                    className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:border-blue-500 focus:outline-none text-gray-900"
                    placeholder="Max" 
                    type="number" 
                    value={filters.max} 
                    onChange={e => setFilters({...filters, max: e.target.value})} 
                  />
                </div>
              </div>
              
              {/* Search Button */}
              <div className="md:col-span-4 flex items-end">
                <button 
                  onClick={onSearch} 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



