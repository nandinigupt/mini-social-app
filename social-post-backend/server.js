const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");

dotenv.config();
connectDB();

const app = express();
const postRoutes = require("./routes/postRoutes");

app.use(cors());
app.use(express.json());

// ✅ Use ONLY ONE auth route file
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT} 🚀`)
);
