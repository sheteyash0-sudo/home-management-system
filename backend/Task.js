const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  taskName: String,
  status: String
});

module.exports = mongoose.model("Task", TaskSchema);
