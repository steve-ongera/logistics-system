const pool = require("../config/db");

// GET /api/dashboard
const getDashboard = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM clients) AS total_clients,
        (SELECT COUNT(*) FROM trucks) AS total_trucks,
        (SELECT COUNT(*) FROM trucks WHERE status = 'available') AS available_trucks,
        (SELECT COUNT(*) FROM drivers WHERE status = 'available') AS available_drivers,
        (SELECT COUNT(*) FROM trips WHERE status = 'pending') AS pending_trips,
        (SELECT COUNT(*) FROM trips WHERE status = 'in_progress') AS active_trips,
        (SELECT COUNT(*) FROM trips WHERE status = 'completed') AS completed_trips,
        (SELECT COALESCE(SUM(rate), 0) FROM trips WHERE status = 'completed') AS total_revenue
    `);

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
