require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { router } = require("./routes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/my-dream-ai";

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use("/api", router);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server xatosi" });
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB ulandi:", mongoose.connection.name);
  } catch (err) {
    console.error("MongoDBga ulanib bo'lmadi:", err.message);
    console.error("MongoDB ishlayotganini yoki MONGODB_URI ni tekshiring (backend/.env.example ga qarang).");
  }
  app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));
}

start();
