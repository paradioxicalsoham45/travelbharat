const router = require("express").Router();
const mongoose = require("mongoose");
const protect = require("../middleware/auth");
const State = require("../models/State");
const City = require("../models/City");
const Place = require("../models/Place");
const pick = require("../utils/pick");
const handleError = require("../utils/handleError");

router.use(protect);

const validId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid id" });
  }
  next();
};

const STATE_FIELDS = ["name", "type", "region", "description", "image"];
const CITY_CREATE_FIELDS = ["name", "state", "description", "image"];
const CITY_UPDATE_FIELDS = ["name", "description", "image"]; // a city can't move to another state
const PLACE_FIELDS = [
  "name",
  "state",
  "city",
  "category",
  "description",
  "historicalSignificance",
  "bestTimeToVisit",
  "entryFee",
  "timings",
  "mapLink",
  "images",
  "nearbyAttractions",
  "featured",
  "verified",
  "sourceUrl",
];

/* ---------------- STATES ---------------- */

router.post("/states", async (req, res) => {
  try {
    const state = await State.create(pick(req.body, STATE_FIELDS));
    res.status(201).json(state);
  } catch (err) {
    handleError(res, err);
  }
});

router.put("/states/:id", validId, async (req, res) => {
  try {
    const state = await State.findById(req.params.id);
    if (!state) return res.status(404).json({ message: "State not found" });
    state.set(pick(req.body, STATE_FIELDS));
    await state.save();
    res.json(state);
  } catch (err) {
    handleError(res, err);
  }
});

router.delete("/states/:id", validId, async (req, res) => {
  try {
    const cityCount = await City.countDocuments({ state: req.params.id });
    if (cityCount > 0) {
      return res
        .status(409)
        .json({ message: `Delete its ${cityCount} city(ies) first` });
    }
    const state = await State.findByIdAndDelete(req.params.id);
    if (!state) return res.status(404).json({ message: "State not found" });
    res.json({ message: "State deleted" });
  } catch (err) {
    handleError(res, err);
  }
});

/* ---------------- CITIES ---------------- */

router.post("/cities", async (req, res) => {
  try {
    const data = pick(req.body, CITY_CREATE_FIELDS);
    if (
      !mongoose.isValidObjectId(data.state) ||
      !(await State.exists({ _id: data.state }))
    ) {
      return res.status(400).json({ message: "A valid state is required" });
    }
    const city = await City.create(data);
    res.status(201).json(city);
  } catch (err) {
    handleError(res, err);
  }
});

router.put("/cities/:id", validId, async (req, res) => {
  try {
    const city = await City.findById(req.params.id);
    if (!city) return res.status(404).json({ message: "City not found" });
    city.set(pick(req.body, CITY_UPDATE_FIELDS));
    await city.save();
    res.json(city);
  } catch (err) {
    handleError(res, err);
  }
});

router.delete("/cities/:id", validId, async (req, res) => {
  try {
    const placeCount = await Place.countDocuments({ city: req.params.id });
    if (placeCount > 0) {
      return res
        .status(409)
        .json({ message: `Delete its ${placeCount} place(s) first` });
    }
    const city = await City.findByIdAndDelete(req.params.id);
    if (!city) return res.status(404).json({ message: "City not found" });
    res.json({ message: "City deleted" });
  } catch (err) {
    handleError(res, err);
  }
});

/* ---------------- PLACES ---------------- */

// The chosen city must belong to the chosen state
async function checkPlaceRefs(stateId, cityId) {
  if (!mongoose.isValidObjectId(stateId) || !mongoose.isValidObjectId(cityId)) {
    return "A valid state and city are required";
  }
  const ok = await City.exists({ _id: cityId, state: stateId });
  return ok ? null : "The selected city does not belong to the selected state";
}

// Keep only valid ids and never let a place list itself as nearby
function cleanNearby(list, selfId) {
  if (!Array.isArray(list)) return undefined;
  return list.filter(
    (id) => mongoose.isValidObjectId(id) && String(id) !== String(selfId || ""),
  );
}

router.get("/places/:id", validId, async (req, res) => {
  try {
    const place = await Place.findById(req.params.id)
      .populate("state", "name slug")
      .populate("city", "name slug")
      .populate("nearbyAttractions", "name slug")
      .lean();
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.json(place);
  } catch (err) {
    handleError(res, err);
  }
});

router.post("/places", async (req, res) => {
  try {
    const data = pick(req.body, PLACE_FIELDS);
    const problem = await checkPlaceRefs(data.state, data.city);
    if (problem) return res.status(400).json({ message: problem });

    if (data.nearbyAttractions)
      data.nearbyAttractions = cleanNearby(data.nearbyAttractions);
    const place = await Place.create(data);
    res.status(201).json(place);
  } catch (err) {
    handleError(res, err);
  }
});

router.put("/places/:id", validId, async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });

    const data = pick(req.body, PLACE_FIELDS);
    const problem = await checkPlaceRefs(
      data.state ?? place.state,
      data.city ?? place.city,
    );
    if (problem) return res.status(400).json({ message: problem });

    if (data.nearbyAttractions)
      data.nearbyAttractions = cleanNearby(data.nearbyAttractions, place._id);
    place.set(data);
    await place.save();
    res.json(place);
  } catch (err) {
    handleError(res, err);
  }
});

router.patch("/places/:id/verify", validId, async (req, res) => {
  try {
    if (typeof req.body.verified !== "boolean") {
      return res
        .status(400)
        .json({ message: "'verified' must be true or false" });
    }
    const place = await Place.findByIdAndUpdate(
      req.params.id,
      { verified: req.body.verified },
      { new: true },
    );
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.json({ id: place._id, name: place.name, verified: place.verified });
  } catch (err) {
    handleError(res, err);
  }
});

router.delete("/places/:id", validId, async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    // Remove it from other places' "nearby" lists
    await Place.updateMany(
      { nearbyAttractions: place._id },
      { $pull: { nearbyAttractions: place._id } },
    );
    res.json({ message: "Place deleted" });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
