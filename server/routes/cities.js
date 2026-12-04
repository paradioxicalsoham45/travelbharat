const router = require("express").Router();
const State = require("../models/State");
const City = require("../models/City");

// GET /api/cities?state=kerala
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.state) {
      const state = await State.findOne({ slug: req.query.state });
      if (!state) return res.json([]);
      filter.state = state._id;
    }
    const cities = await City.find(filter)
      .sort("name")
      .populate("state", "name slug")
      .lean();
    res.json(cities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
