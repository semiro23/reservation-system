import React from "react";

const destinations = [
  {
    city: "Dubai",
    country: "UAE",
    flag: "🇦🇪",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
  },
  {
    city: "Addis Ababa",
    country: "Ethiopia",
    flag: "🇪🇹",
    image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&h=600&fit=crop",
  },
  {
    city: "Guangzhou",
    country: "China",
    flag: "🇨🇳",
    image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=800&h=600&fit=crop",
  },
  {
    city: "Doha",
    country: "Qatar",
    flag: "🇶🇦",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=600&fit=crop",
  },
  {
    city: "Nairobi",
    country: "Kenya",
    flag: "🇰🇪",
    image: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=800&h=600&fit=crop",
  },
];

export default function ExploreDestinations() {
  return (
    <section style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 20px',
      backgroundColor: 'white'
    }}>
      <h2 style={{ 
        fontSize: '28px', 
        fontWeight: 'bold', 
        marginBottom: '8px',
        color: '#1a1a1a'
      }}>
        Trending destinations
      </h2>
      <p style={{ 
        color: '#6b7280', 
        marginBottom: '24px',
        fontSize: '16px'
      }}>
        Most popular choices for travellers from Ethiopia
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '16px'
      }}>
        {destinations.map((dest, i) => (
          <div
            key={i}
            style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              height: i < 2 ? '240px' : '200px'
            }}
            className="destination-card"
          >
            <img
              src={dest.image}
              alt={dest.city}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              color: 'white'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                {dest.city} <span style={{ fontSize: '24px' }}>{dest.flag}</span>
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
