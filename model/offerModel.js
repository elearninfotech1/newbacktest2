const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
  offerdesc: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("offers", offerSchema);
