const express = require("express");
const router = express.Router();
const {
  getTrucks,
  getTruckById,
  createTruck,
  updateTruck,
  deleteTruck,
} = require("../controllers/truckController");

router.get("/", getTrucks);
router.get("/:id", getTruckById);
router.post("/", createTruck);
router.put("/:id", updateTruck);
router.delete("/:id", deleteTruck);

module.exports = router;
