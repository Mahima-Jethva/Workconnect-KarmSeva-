const mongoose = require("mongoose");

const connectionSchema = new mongoose.Schema({
  userId: String,
  workerId: String,
  status: {
    type: String,
    default: "pending" // pending, accepted, rejected
  }
});

module.exports = mongoose.model("Connection", connectionSchema);