const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Logistics API is running" });
});

// Routes
app.use("/api/clients", require("./routes/clientRoutes"));

// Error handler must be LAST
app.use(errorHandler);

module.exports = app;