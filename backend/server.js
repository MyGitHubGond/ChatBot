const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server started");
});

const userRoutes = require("./routes/userRoutes");

app.use("/api/user", userRoutes);

const chatRoutes = require("./routes/chatRoutes");

app.use("/api/chat", chatRoutes);