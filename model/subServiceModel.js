const mongoose = require("mongoose");

const subServiceSchema = new mongoose.Schema({
  subsname: {
    type: String,
    required: true,
  },
  sname: {
    type: String,
    required: true,
  },
  subsdesc: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("subservices", subServiceSchema);
