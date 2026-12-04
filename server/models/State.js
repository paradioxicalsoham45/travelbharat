const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const stateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    type: { type: String, enum: ["State", "UT"], default: "State" },
    region: {
      type: String,
      enum: ["North", "North East", "East", "Central", "West", "South"],
      required: true,
    },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true },
);

stateSchema.pre("validate", function (next) {
  if (this.name) this.slug = slugify(this.name);
});

module.exports = mongoose.model("State", stateSchema);
