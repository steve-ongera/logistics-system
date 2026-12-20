const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  // 23505 = unique violation (e.g. duplicate plate number)
  if (err.code === "23505") {
    return res.status(409).json({ message: "That value already exists" });
  }

  // 23503 = foreign key violation (e.g. deleting a client that has trips)
  if (err.code === "23503") {
    return res
      .status(409)
      .json({ message: "Cannot complete: this record is linked to other records" });
  }

  res.status(500).json({ message: "Something went wrong on the server" });
};

module.exports = errorHandler;
