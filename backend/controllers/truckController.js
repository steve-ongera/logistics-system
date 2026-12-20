const pool = require("../config/db");

// GET /api/trucks
const getTrucks = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM trucks ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

// GET /api/trucks/:id
const getTruckById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM trucks WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Truck not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// POST /api/trucks
const createTruck = async (req, res, next) => {
  try {
    const { plate_number, type, capacity_tons, status } = req.body;

    if (!plate_number) {
      return res.status(400).json({ message: "Plate number is required" });
    }

    const result = await pool.query(
      `INSERT INTO trucks (plate_number, type, capacity_tons, status)
       VALUES ($1, $2, $3, COALESCE($4, 'available'))
       RETURNING *`,
      [plate_number, type, capacity_tons || null, status]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// PUT /api/trucks/:id
const updateTruck = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { plate_number, type, capacity_tons, status } = req.body;

    if (!plate_number) {
      return res.status(400).json({ message: "Plate number is required" });
    }

    const result = await pool.query(
      `UPDATE trucks
       SET plate_number = $1, type = $2, capacity_tons = $3, status = COALESCE($4, status)
       WHERE id = $5
       RETURNING *`,
      [plate_number, type, capacity_tons || null, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Truck not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trucks/:id
const deleteTruck = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM trucks WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Truck not found" });
    }

    res.json({ message: "Truck deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTrucks,
  getTruckById,
  createTruck,
  updateTruck,
  deleteTruck,
};
