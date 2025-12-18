const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
  title: String,
  price: Number,
  bedrooms: Number,
  size: String,
  description: String,
  photos: [String],
});

module.exports = mongoose.model("Property", PropertySchema);
