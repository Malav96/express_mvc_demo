const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const commentRoutes = require("./routes/commentRoutes");


dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);

// Database sync
sequelize
  .sync()
  .then(() => console.log("✅ Database connected & models synced"))
  .catch((err) => console.log("❌ DB connection error: " + err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));