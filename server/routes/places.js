const router = require("express").Router();
const State = require("../models/State");
const City = require("../models/City");
const Place = require("../models/Place");
const escapeRegex = require("../utils/escapeRegex");

const emptyResult = (page) => ({ total: 0, page, pages: 0, results: [] });

router.get("/", async (req, res) => {
  try {
    const { state, city, category, q, featured } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 12, 1), 50);
    const filter = {};

    if (state) {
      const s = await State.findOne({ slug: state });
      if (!s) return res.json(emptyResult(page));
      filter.state = s._id;
    }

    if (city) {
      const cityFilter = { slug: city };
      if (filter.state) cityFilter.state = filter.state;
      const cities = await City.find(cityFilter).select("_id");
      if (!cities.length) return res.json(emptyResult(page));
      filter.city = { $in: cities.map((c) => c._id) };
    }

    if (category) {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }

    if (featured === "true") filter.featured = true;

    // Search by place name, state, city or category
    if (q && q.trim()) {
      const rx = new RegExp(escapeRegex(q.trim()), "i");
      const [states, cities] = await Promise.all([
        State.find({ name: rx }).select("_id"),
        City.find({ name: rx }).select("_id"),
      ]);
      filter.$or = [
        { name: rx },
        { category: rx },
        { state: { $in: states.map((s) => s._id) } },
        { city: { $in: cities.map((c) => c._id) } },
      ];
    }

    const [total, results] = await Promise.all([
      Place.countDocuments(filter),
      Place.find(filter)
        .sort({ featured: -1, name: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select(
          "name slug category description images featured verified state city",
        )
        .populate("state", "name slug")
        .populate("city", "name slug")
        .lean(),
    ]);

    res.json({ total, page, pages: Math.ceil(total / limit), results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/places/categories
router.get("/categories", async (req, res) => {
  try {
    const counts = await Place.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [c._id, c.count]));
    const categories = Place.schema.path("category").enumValues.map((name) => ({
      name,
      count: countMap.get(name) || 0,
    }));
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:state/:city/:slug", async (req, res) => {
  try {
    const state = await State.findOne({ slug: req.params.state });
    const city =
      state &&
      (await City.findOne({ state: state._id, slug: req.params.city }));
    const place =
      city &&
      (await Place.findOne({ city: city._id, slug: req.params.slug })
        .populate("state", "name slug region")
        .populate("city", "name slug")
        .populate({
          path: "nearbyAttractions",
          select: "name slug category images state city",
          populate: [
            { path: "state", select: "name slug" },
            { path: "city", select: "name slug" },
          ],
        })
        .lean());

    if (!place) return res.status(404).json({ message: "Place not found" });
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
