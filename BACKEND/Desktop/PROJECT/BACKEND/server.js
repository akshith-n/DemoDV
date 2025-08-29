const express = require("express");
const connectDB = require("./config/db");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userROutes");

const app = express();

// Middleware
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Connect DB
connectDB();

// Routes
app.use("/api", postRoutes);

app.use("/users", userRoutes);


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
