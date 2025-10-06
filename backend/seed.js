const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hotel = require("./models/Hotel");

async function run() {
  await connectDB();
  const samples = [
    {
      name: "Seaside Resort",
      location: "Miami, FL",
      description: "Beachfront resort with ocean views",
      pricePerNight: 220,
      amenities: ["Pool", "WiFi", "Gym"],
      images: [],
      rooms: 120
    },
    {
      name: "City Center Hotel",
      location: "New York, NY",
      description: "In the heart of Manhattan",
      pricePerNight: 300,
      amenities: ["WiFi", "Bar", "Restaurant"],
      images: [],
      rooms: 200
    },
    {
      name: "Mountain Lodge",
      location: "Denver, CO",
      description: "Cozy lodge near the slopes",
      pricePerNight: 150,
      amenities: ["WiFi", "Ski Storage"],
      images: [],
      rooms: 60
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



