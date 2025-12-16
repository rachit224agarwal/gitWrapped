process.on("uncaughtException", (err) => {
  console.log("🔥 Uncaught Exception:", err.message);
  console.log(err.stack);
});

process.on("unhandledRejection", (err) => {
  console.log("🔥 Unhandled Promise Rejection:", err.message);
  console.log(err.stack);
});

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import wrappedRoutes from "./routes/wrappedRoutes.js";

dotenv.config();

console.log("📦 Loading modules...");

const app = express();

app.use(cors());
app.use(express.json());

console.log("✅ Server starting...");
console.log("TOKEN:", process.env.GITHUB_TOKEN ? "Loaded ✓" : "NOT LOADED ❌");

app.get("/", (req, res) => {
  console.log("📍 Root endpoint hit");
  res.send("GitHub Wrapped Backend Running 🚀");
});

app.use("/api/wrapped", (req, res, next) => {
  console.log(`📍 API request: ${req.method} ${req.path}`);
  next();
}, wrappedRoutes);

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err.message || err);
  res.status(500).json({ success: false, message: err.message });
});

// Use port 3001 instead of 5000 (5000 is used by AirPlay on macOS)
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✨ Server running on port ${PORT}`);
  console.log(`🌐 Try: http://localhost:${PORT}/`);
  console.log(`🌐 Try: http://localhost:${PORT}/api/wrapped/test`);
}).on('error', (err) => {
  console.log("❌ Server failed to start:", err.message);
});