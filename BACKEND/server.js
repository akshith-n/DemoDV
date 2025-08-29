const express = require("express");
const connectDB = require("./config/db");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");


const app = express();

// Middleware
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Connect DB
connectDB();

// Routes
app.use("/api", postRoutes);

app.use("/users", userRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
