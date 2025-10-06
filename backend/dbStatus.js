const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Hotel = require("./models/Hotel");

async function main() {
  await connectDB();
  const state = mongoose.connection.readyState; // 1 = connected
  const userCount = await User.estimatedDocumentCount().catch(() => 0);
  const hotelCount = await Hotel.estimatedDocumentCount().catch(() => 0);
  console.log(JSON.stringify({ connected: state === 1, state, counts: { users: userCount, hotels: hotelCount } }));
  await mongoose.connection.close();
}

main().catch((e) => { console.error(e); process.exit(1); });



