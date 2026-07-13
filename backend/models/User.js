const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  role: {
    type: String,
    enum: ["user", "worker", "admin"],
    default: "user",
  },

  isVerified: {
    type: Boolean,
    default: false,
  },

  skills: [String],
  price: Number,
  experience: String,

  documents: {
    aadhar: String,
    pan: String,
  },

  notifications: [
  {
    message: String,
    date: { type: Date, default: Date.now }
  }
],
});

module.exports = mongoose.model("User", userSchema);