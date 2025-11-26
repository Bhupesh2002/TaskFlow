const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, default: "pending" } 
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
