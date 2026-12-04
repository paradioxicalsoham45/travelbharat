require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const helmet = require("helmet");
app.set("trust proxy", 1); 
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(",").map((s) => s.trim())
      : true, 
  }),
);

const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

require("./models/State.js");
require("./models/City.js");
require("./models/Place.js");

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", project: "TravelBharat" });
});

app.use("/api/states", require("./routes/states.js"));
app.use("/api/cities", require("./routes/cities.js"));
app.use("/api/places", require("./routes/places.js"));
app.use("/api/admin", require("./routes/admin.js"));

app.use("/api/auth", require("./routes/auth.js"));

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});



const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB is Connected");
    app.listen(PORT, () => console.log(`Server is Running on Port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed");
    process.exit(1);
  });
