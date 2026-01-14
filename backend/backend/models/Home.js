const mongoose = require("mongoose");

const HomeSchema = new mongoose.Schema({
  homeName: String,
  address: String,
  rooms: Number
});

module.exports = mongoose.model("Home", HomeSchema);
