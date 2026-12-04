const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    city: { type: mongoose.Schema.Types.ObjectId, ref: "City", required: true },
    category: {
      type: String,
      enum: ["Heritage", "Nature", "Religious", "Adventure"],
      required: true,
    },
    description: { type: String, required: true },
    historicalSignificance: { type: String, default: "" },
    bestTimeToVisit: { type: String, default: "" },
    entryFee: { type: String, default: "" },
    timings: { type: String, default: "" },
    mapLink: { type: String, default: "" },
    images: [
      {
        url: { type: String, required: true },
        caption: { type: String, default: "" },
      },
    ],
    nearbyAttractions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Place" }],
    featured: { type: Boolean, default: false },
    verified: { type: Boolean, default: false },
    sourceUrl: { type: String, default: "" },
  },
  { timestamps: true },
);

placeSchema.pre("validate", function (next) {
  if (this.name) this.slug = slugify(this.name);
});

placeSchema.index({ city: 1, slug: 1 }, { unique: true });

// For search by name and description
placeSchema.index({ name: "text", description: "text" });

module.exports = mongoose.model("Place", placeSchema);
