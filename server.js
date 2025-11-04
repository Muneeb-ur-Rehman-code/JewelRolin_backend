// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const connectdb = require('./config/db');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to local MongoDB
connectdb();

// Routes
const userRoutes = require("./Routes/userRoutes");
const productRoutes = require("./Routes/productRoutes");
const orderRoutes = require("./Routes/orderRoutes");
const paymentRoutes = require("./Routes/paymentRoutes");
const cartRoutes = require("./Routes/cartRoutes.js");

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);

// Generic error handler: always return JSON so frontend can parse message
app.use((err, req, res, next) => {
  console.error("[server] error:", err && (err.stack || err.message || err));
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
    // in dev you might send stack; keep minimal for production
    error: process.env.NODE_ENV === "development" ? (err.stack || err) : undefined,
  });
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
