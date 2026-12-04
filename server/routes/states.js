const router = require("express").Router();
const State = require("../models/State");
const City = require("../models/City");
const Place = require("../models/Place");

// GET /api/states?region=North
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.region) filter.region = req.query.region;

    const states = await State.find(filter).sort("name").lean();
    const counts = await Place.aggregate([
      { $group: { _id: "$state", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

    res.json(
      states.map((s) => ({
        ...s,
        placeCount: countMap.get(String(s._id)) || 0,
      })),
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/states/rajasthan
router.get("/:slug", async (req, res) => {
  try {
    const state = await State.findOne({ slug: req.params.slug }).lean();
    if (!state) return res.status(404).json({ message: "State not found" });

    const cities = await City.find({ state: state._id }).sort("name").lean();
    const counts = await Place.aggregate([
      { $match: { state: state._id } },
      { $group: { _id: "$city", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

    res.json({
      ...state,
      cities: cities.map((c) => ({
        ...c,
        placeCount: countMap.get(String(c._id)) || 0,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
