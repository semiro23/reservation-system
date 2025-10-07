import React from "react";
import { useNavigate } from "react-router-dom";

const hotels = [
  {
    name: "Radisson Blu Hotel",
    location: "Kazanchis, Addis Ababa, Ethiopia",
    rating: 9.1,
    reviewText: "Superb",
    reviews: 532,
    price: 120,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/51449044.jpg?k=8f8b0b1c5c8e8b8c8c8c8c8c8c8c8c8c8c8c8c8c&o="
  },
  {
    name: "Sheraton Addis",
    location: "Taitu Street, Addis Ababa, Ethiopia",
    rating: 8.8,
    reviewText: "Fabulous",
    reviews: 1245,
    price: 150,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/13449044.jpg?k=8f8b0b1c5c8e8b8c8c8c8c8c8c8c8c8c8c8c8c8c&o="
  },
  {
    name: "Hyatt Regency Addis Ababa",
    location: "Meskel Square, Addis Ababa, Ethiopia",
    rating: 9.0,
    reviewText: "Superb",
    reviews: 687,
    price: 135,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/234449044.jpg?k=8f8b0b1c5c8e8b8c8c8c8c8c8c8c8c8c8c8c8c8c&o="
  },
  {
    name: "Marriott Executive Apartments",
    location: "Bole, Addis Ababa, Ethiopia",
    rating: 8.9,
    reviewText: "Fabulous",
    reviews: 421,
    price: 110,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/456449044.jpg?k=8f8b0b1c5c8e8b8c8c8c8c8c8c8c8c8c8c8c8c8c&o="
  }
];

export default function HotelsGuestsLove() {
  const navigate = useNavigate();

  return (
    <section style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 20px',
      backgroundColor: 'white'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px' 
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a' }}>
          Hotels guests love
        </h2>
        <a 
          href="#" 
          style={{ 
            color: '#0071c2', 
            fontSize: '14px', 
            textDecoration: 'none',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
        >
          Discover all hotels →
        </a>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {hotels.map((hotel, i) => (
          <div
            key={i}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'}
            onClick={() => navigate('/')}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={hotel.image}
                alt={hotel.name}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover'
                }}
              />
              <button 
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  alert('Added to wishlist!');
                }}
              >
                ❤️
              </button>
            </div>

            <div style={{ padding: '16px' }}>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: '600', 
                marginBottom: '4px',
                color: '#1a1a1a'
              }}>
                {hotel.name}
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280', 
                marginBottom: '12px' 
              }}>
                {hotel.location}
              </p>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                marginBottom: '12px',
                flexWrap: 'wrap'
              }}>
                <span style={{
                  backgroundColor: '#003580',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  padding: '4px 8px',
                  borderRadius: '4px'
                }}>
                  {hotel.rating}
                </span>
                <span style={{ fontSize: '14px', color: '#1a1a1a', fontWeight: '500' }}>
                  {hotel.reviewText}
                </span>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>
                  · {hotel.reviews} reviews
                </span>
              </div>

              <p style={{ fontSize: '14px', color: '#4b5563' }}>
                Starting from{" "}
                <span style={{ fontWeight: 'bold', color: '#1a1a1a', fontSize: '16px' }}>
                  US${hotel.price}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
