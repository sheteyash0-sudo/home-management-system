const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
  roomName: String,
  roomType: String
});

module.exports = mongoose.model("Room", RoomSchema);
