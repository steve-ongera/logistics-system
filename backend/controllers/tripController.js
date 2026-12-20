const pool = require("../config/db");

// The same SELECT is used for the list and for a single trip.
// JOIN pulls in the client name, truck plate and driver name.
const TRIP_QUERY = `
  SELECT t.*,
         c.name AS client_name,
         tr.plate_number,
         d.name AS driver_name
  FROM trips t
  LEFT JOIN clients c ON t.client_id = c.id
  LEFT JOIN trucks tr ON t.truck_id = tr.id
  LEFT JOIN drivers d ON t.driver_id = d.id
`;

// GET /api/trips
const getTrips = async (req, res, next) => {
  try {
    const result = await pool.query(`${TRIP_QUERY} ORDER BY t.id DESC`);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

// GET /api/trips/:id
const getTripById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`${TRIP_QUERY} WHERE t.id = $1`, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// POST /api/trips
const createTrip = async (req, res, next) => {
  try {
    const {
      client_id,
      truck_id,
      driver_id,
      origin,
      destination,
      cargo,
      rate,
      start_date,
      end_date,
    } = req.body;

    if (!client_id || !truck_id || !driver_id) {
      return res
        .status(400)
        .json({ message: "Client, truck and driver are required" });
    }

    const result = await pool.query(
      `INSERT INTO trips
         (client_id, truck_id, driver_id, origin, destination, cargo, rate, start_date, end_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        client_id,
        truck_id,
        driver_id,
        origin,
        destination,
        cargo,
        rate || null,
        start_date || null,
        end_date || null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// PUT /api/trips/:id
const updateTrip = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      client_id,
      truck_id,
      driver_id,
      origin,
      destination,
      cargo,
      rate,
      start_date,
      end_date,
    } = req.body;

    if (!client_id || !truck_id || !driver_id) {
      return res
        .status(400)
        .json({ message: "Client, truck and driver are required" });
    }

    const result = await pool.query(
      `UPDATE trips
       SET client_id = $1, truck_id = $2, driver_id = $3, origin = $4,
           destination = $5, cargo = $6, rate = $7, start_date = $8, end_date = $9
       WHERE id = $10
       RETURNING *`,
      [
        client_id,
        truck_id,
        driver_id,
        origin,
        destination,
        cargo,
        rate || null,
        start_date || null,
        end_date || null,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/trips/:id/status
// Changing a trip's status also updates the truck and driver status.
// We use a transaction so either ALL updates happen or NONE do.
const updateTripStatus = async (req, res, next) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["pending", "in_progress", "completed"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    await client.query("BEGIN");

    const result = await client.query(
      "UPDATE trips SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Trip not found" });
    }

    const trip = result.rows[0];

    if (status === "in_progress") {
      await client.query("UPDATE trucks SET status = 'on_trip' WHERE id = $1", [trip.truck_id]);
      await client.query("UPDATE drivers SET status = 'on_trip' WHERE id = $1", [trip.driver_id]);
    }

    if (status === "completed") {
      await client.query("UPDATE trucks SET status = 'available' WHERE id = $1", [trip.truck_id]);
      await client.query("UPDATE drivers SET status = 'available' WHERE id = $1", [trip.driver_id]);
      await client.query("UPDATE trips SET end_date = COALESCE(end_date, CURRENT_DATE) WHERE id = $1", [id]);
    }

    await client.query("COMMIT");
    res.json(trip);
  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
};

// DELETE /api/trips/:id
const deleteTrip = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM trips WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json({ message: "Trip deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTrips,
  getTripById,
  createTrip,
  updateTrip,
  updateTripStatus,
  deleteTrip,
};
