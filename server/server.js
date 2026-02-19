const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/recruiters", require("./routes/recruiterRoutes"));
app.use("/api/placement", require("./routes/placementRoutes"));

// Root test route
app.get("/", (req, res) => {
  res.send("Gradnex Backend Running 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
