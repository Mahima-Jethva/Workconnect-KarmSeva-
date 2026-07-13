const mongoose = require("mongoose");

const hireSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  message: {
    type: String,
    default: "User wants to hire you"
  },
  status: {
    type: String,
    default: "pending" // pending, accepted, completed
  }
}, { timestamps: true });

module.exports = mongoose.model("Hire", hireSchema);