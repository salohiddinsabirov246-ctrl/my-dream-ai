require("dotenv").config();
const mongoose = require("mongoose");
const { seedDatabase } = require("./routes");

async function main() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/my-dream-ai";
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  await seedDatabase();
  console.log("Ma'lumotlar to'ldirildi (seed tayyor).");
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Seed xatosi:", err.message);
  process.exit(1);
});
