const pool = require("../config/db");

// GET /api/clients - list all clients
const getClients = async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM clients ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

// GET /api/clients/:id - get one client
const getClientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM clients WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// POST /api/clients - create a client
const createClient = async (req, res, next) => {
  try {
    const { name, contact_person, phone, email } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const result = await pool.query(
      `INSERT INTO clients (name, contact_person, phone, email)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, contact_person, phone, email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// PUT /api/clients/:id - update a client
const updateClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, contact_person, phone, email } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const result = await pool.query(
      `UPDATE clients
       SET name = $1, contact_person = $2, phone = $3, email = $4
       WHERE id = $5
       RETURNING *`,
      [name, contact_person, phone, email, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/clients/:id - delete a client
const deleteClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM clients WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json({ message: "Client deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};