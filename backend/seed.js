const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hotel = require("./models/Hotel");

async function run() {
  await connectDB();
  const samples = [
    {
      name: "Seaside Resort & Spa",
      location: "Miami Beach, Florida",
      description: "Luxurious beachfront resort with stunning ocean views, infinity pool, and world-class spa facilities. Perfect for a relaxing getaway.",
      pricePerNight: 220,
      amenities: ["Infinity Pool", "Free WiFi", "Fitness Center", "Spa", "Beach Access", "Restaurant"],
      images: [
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
      ],
      rooms: 120,
      starRating: 5,
      propertyType: "resort",
      address: {
        city: "Miami Beach",
        country: "USA",
        street: "1234 Ocean Drive"
      },
      popularFacilities: {
        freeWifi: true,
        freeParking: true,
        pool: true,
        spa: true,
        restaurant: true,
        gym: true
      }
    },
    {
      name: "Manhattan Grand Hotel",
      location: "New York, NY",
      description: "Elegant hotel in the heart of Manhattan with breathtaking city views, rooftop bar, and easy access to Times Square and Central Park.",
      pricePerNight: 300,
      amenities: ["Free WiFi", "Rooftop Bar", "Fine Dining", "Concierge", "Room Service"],
      images: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800"
      ],
      rooms: 200,
      starRating: 5,
      propertyType: "hotel",
      address: {
        city: "New York",
        country: "USA",
        street: "789 Fifth Avenue"
      },
      popularFacilities: {
        freeWifi: true,
        restaurant: true,
        gym: true,
        airportShuttle: true
      }
    },
    {
      name: "Alpine Mountain Lodge",
      location: "Aspen, Colorado",
      description: "Cozy mountain lodge with rustic charm, ski-in/ski-out access, and panoramic mountain views. Perfect for winter sports enthusiasts.",
      pricePerNight: 180,
      amenities: ["Free WiFi", "Ski Storage", "Fireplace Lounge", "Hot Tub", "Mountain Views"],
      images: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800"
      ],
      rooms: 60,
      starRating: 4,
      propertyType: "lodge",
      address: {
        city: "Aspen",
        country: "USA",
        street: "456 Mountain Road"
      },
      popularFacilities: {
        freeWifi: true,
        freeParking: true,
        restaurant: true
      }
    },
    {
      name: "Tropical Paradise Resort",
      location: "Honolulu, Hawaii",
      description: "Beachfront paradise with private beach, multiple pools, and authentic Hawaiian hospitality. Experience the true spirit of Aloha.",
      pricePerNight: 350,
      amenities: ["Private Beach", "Multiple Pools", "Spa", "Water Sports", "Free WiFi", "Luau Shows"],
      images: [
        "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
      ],
      rooms: 250,
      starRating: 5,
      propertyType: "resort",
      address: {
        city: "Honolulu",
        country: "USA",
        street: "100 Waikiki Beach Walk"
      },
      popularFacilities: {
        freeWifi: true,
        pool: true,
        spa: true,
        restaurant: true,
        gym: true,
        airportShuttle: true
      }
    },
    {
      name: "Downtown Business Hotel",
      location: "San Francisco, CA",
      description: "Modern business hotel with state-of-the-art conference facilities, located in the financial district with easy access to major tech companies.",
      pricePerNight: 250,
      amenities: ["Free WiFi", "Business Center", "Meeting Rooms", "Express Checkout", "Coffee Bar"],
      images: [
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800"
      ],
      rooms: 150,
      starRating: 4,
      propertyType: "hotel",
      address: {
        city: "San Francisco",
        country: "USA",
        street: "555 Market Street"
      },
      popularFacilities: {
        freeWifi: true,
        gym: true,
        restaurant: true,
        airportShuttle: true
      }
    },
    {
      name: "Historic Boutique Inn",
      location: "Charleston, SC",
      description: "Charming boutique hotel in a restored 19th-century mansion, featuring period furnishings and Southern hospitality at its finest.",
      pricePerNight: 195,
      amenities: ["Free WiFi", "Complimentary Breakfast", "Garden Courtyard", "Historic Tours"],
      images: [
        "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800"
      ],
      rooms: 45,
      starRating: 4,
      propertyType: "guesthouse",
      address: {
        city: "Charleston",
        country: "USA",
        street: "123 Historic Lane"
      },
      popularFacilities: {
        freeWifi: true,
        freeParking: true,
        restaurant: true
      }
    }
  ];

  await Hotel.deleteMany({});
  await Hotel.insertMany(samples);
  console.log("Seeded hotels:", samples.length);
  await mongoose.connection.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});



