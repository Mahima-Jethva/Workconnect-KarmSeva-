const express = require("express");
const router = express.Router();
const Hire = require("../models/Hire");
const User = require("../models/User");

// ✅ SEND HIRE REQUEST
// router.post("/hire", async (req, res) => {
//   try {
//     const { userId, workerId } = req.body;

//     const newHire = new Hire({
//       userId,
//       workerId
//     });

//     await newHire.save();

//     res.json("Hire request sent");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });

// router.post("/hire", async (req, res) => {
//   try {
//     const { userId, workerId } = req.body;

//     if (!userId || !workerId) {
//       return res.status(400).json("Missing IDs");
//     }

//     const newHire = new Hire({
//       userId,
//       workerId
//     });

//     await newHire.save();

//     // 🔥 ADD THIS (IMPORTANT)
//     const worker = await require("../models/User").findById(workerId);

//     worker.notifications.push({
//       message: "📩 New hire request received"
//     });

//     await worker.save();

//     res.json("Hire request sent");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });

// router.post("/hire", async (req, res) => {
//   try {
//     const { userId, workerId } = req.body;

//     if (!userId || !workerId) {
//       return res.status(400).json("Missing IDs");
//     }

//     const newHire = new Hire({
//       userId,
//       workerId
//     });

//     await newHire.save();

//      const worker = await User.findById(workerId);

//     worker.notifications.push({
//       message: "📩 New hire request received"
//     });

//     await worker.save();

//     res.json("Hire request sent");

//   }
//    catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });

router.post("/hire", async (req, res) => {
  try {
    const { userId, workerId } = req.body;

    console.log("Incoming:", userId, workerId); // 🔥 DEBUG

    // ✅ CHECK IDs EXIST
    if (!userId || !workerId) {
      return res.status(400).json("Missing IDs");
    }

    // ✅ CHECK VALID OBJECT ID FORMAT
    const mongoose = require("mongoose");

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(workerId)
    ) {
      return res.status(400).json("Invalid ID format");
    }

    // ✅ SAVE HIRE REQUEST
    const newHire = new Hire({
      userId,
      workerId
    });

    await newHire.save();

    // ✅ FIND WORKER
    const worker = await User.findById(workerId);

    if (!worker) {
      return res.status(404).json("Worker not found");
    }

    // ✅ ADD NOTIFICATION
    worker.notifications.push({
      message: "📩 New hire request received",
      type: "hire"
    });

    await worker.save();

    res.json("Hire request sent");

  } catch (err) {
    console.log("HIRE ERROR:", err);
    res.status(500).json("Server error");
  }
});

// GET requests for worker
router.get("/:workerId", async (req, res) => {
  try {
    const requests = await Hire.find({
      workerId: req.params.workerId
    }).populate("userId");

    res.json(requests);

  } catch (err) {
    console.log(err);
    res.status(500).json("Error fetching requests");
  }
});


// // ✅ ACCEPT REQUEST
// router.put("/accept/:id", async (req, res) => {
//   try {
//     const hire = await Hire.findById(req.params.id).populate("userId");

//     hire.status = "accepted";
//     await hire.save();

//     // 🔔 notify USER
//     const user = await User.findById(hire.userId._id);

//     user.notifications.push({
//       message: "✅ Your hire request has been accepted"
//     });

//     await user.save();

//     res.json("Accepted");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });

// // ❌ REJECT REQUEST
// router.put("/reject/:id", async (req, res) => {
//   try {
//     const hire = await Hire.findById(req.params.id).populate("userId");

//     hire.status = "rejected";
//     await hire.save();

//     // 🔔 notify USER
//     const user = await User.findById(hire.userId._id);

//     user.notifications.push({
//       message: "❌ Your hire request was rejected"
//     });

//     await user.save();

//     res.json("Rejected");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });


// ✅ ACCEPT REQUEST
// router.put("/accept/:id", async (req, res) => {
//   try {
//     const hire = await Hire.findById(req.params.id).populate("userId");

//     hire.status = "accepted";
//     await hire.save();

//     // 🔔 notify user
//     const user = await User.findById(hire.userId._id);
//     user.notifications.push({
//       message: "✅ Your request has been ACCEPTED by worker"
//     });
//     await user.save();

//     res.json("Accepted");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });

// router.put("/accept/:id", async (req, res) => {
//   try {
//     const hire = await Hire.findById(req.params.id).populate("userId");

//     // ✅ check hire
//     if (!hire) {
//       return res.status(404).json("Hire not found");
//     }

//     // ✅ check userId inside hire
//     if (!hire.userId) {
//       return res.status(404).json("User not linked to hire");
//     }

//     hire.status = "accepted";
//     await hire.save();

//     const user = await User.findById(hire.userId._id);

//     // ✅ check user exists
//     if (!user) {
//       return res.status(404).json("User not found");
//     }

//     user.notifications.push({
//       message: "✅ Your request has been ACCEPTED by worker"
//     });

//     await user.save();

//     res.json("Accepted");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });

router.put("/accept/:id", async (req, res) => {
  try {
    const hire = await Hire.findById(req.params.id).populate("userId");

    if (!hire || !hire.userId) {
      return res.status(404).json("Hire/User not found");
    }

    hire.status = "accepted";
    await hire.save();

    const user = await User.findById(hire.userId._id);

    if (!user) return res.status(404).json("User not found");

    user.notifications.push({
      message: "✅ Your request has been ACCEPTED by worker"
    });

    await user.save();

    res.json("Accepted");

  } catch (err) {
    console.log(err);
    res.status(500).json("Error");
  }
});

// ❌ REJECT REQUEST
// router.put("/reject/:id", async (req, res) => {
//   try {
//     const hire = await Hire.findById(req.params.id).populate("userId");

//     hire.status = "rejected";
//     await hire.save();

//     // 🔔 notify user
//     const user = await User.findById(hire.userId._id);
//     user.notifications.push({
//       message: "❌ Your request has been REJECTED by worker"
//     });
//     await user.save();

//     res.json("Rejected");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });

router.put("/reject/:id", async (req, res) => {
  try {
    const hire = await Hire.findById(req.params.id).populate("userId");

    if (!hire || !hire.userId) {
      return res.status(404).json("Hire/User not found");
    }

    // if (!hire.userId) {
    //   return res.status(404).json("User not linked to hire");
    // }

    hire.status = "rejected";
    await hire.save();

    const user = await User.findById(hire.userId._id);

    if (!user) {
      return res.status(404).json("User not found");
    }

    user.notifications.push({
      message: "❌ Your request has been REJECTED by worker"
    });

    await user.save();

    res.json("Rejected");

  } catch (err) {
    console.log(err);
    res.status(500).json("Error");
  }
});

module.exports = router;