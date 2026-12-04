const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true },
);

citySchema.pre("validate", function (next) {
  if (this.name) this.slug = slugify(this.name);
  
});

citySchema.index({ state: 1, slug: 1 }, { unique: true });

module.exports = mongoose.model("City", citySchema);
