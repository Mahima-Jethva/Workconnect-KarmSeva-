const express = require("express");
const router = express.Router();
const Connection = require("../models/Connection");
const auth = require("../middleware/auth");

// ✅ Send request (User → Worker)
router.post("/send/:workerId", auth, async (req, res) => {
  try {
    const newRequest = new Connection({
      userId: req.user.id,
      workerId: req.params.workerId,
      status: "pending"
    });

    await newRequest.save();

    res.json("Request Sent");

  } catch (err) {
    console.log(err);
    res.status(500).json("Error");
  }
});

module.exports = router;