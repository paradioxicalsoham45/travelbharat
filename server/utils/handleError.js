module.exports = (res, err) => {
  if (err.code === 11000) {
    return res
      .status(409)
      .json({ message: "This entry already exists (duplicate name)" });
  }
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid value for " + err.path });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
};
