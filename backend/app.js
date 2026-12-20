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
app.use("/api/trucks", require("./routes/truckRoutes"));
app.use("/api/drivers", require("./routes/driverRoutes"));
app.use("/api/trips", require("./routes/tripRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// Error handler must be LAST
app.use(errorHandler);

module.exports = app;
