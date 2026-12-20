const pool = require("../config/db");

// GET /api/drivers
const getDrivers = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM drivers ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

// GET /api/drivers/:id
const getDriverById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM drivers WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// POST /api/drivers
const createDriver = async (req, res, next) => {
  try {
    const { name, phone, license_no, status } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const result = await pool.query(
      `INSERT INTO drivers (name, phone, license_no, status)
       VALUES ($1, $2, $3, COALESCE($4, 'available'))
       RETURNING *`,
      [name, phone, license_no || null, status]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// PUT /api/drivers/:id
const updateDriver = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, phone, license_no, status } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const result = await pool.query(
      `UPDATE drivers
       SET name = $1, phone = $2, license_no = $3, status = COALESCE($4, status)
       WHERE id = $5
       RETURNING *`,
      [name, phone, license_no || null, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/drivers/:id
const deleteDriver = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM drivers WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json({ message: "Driver deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver,
};
