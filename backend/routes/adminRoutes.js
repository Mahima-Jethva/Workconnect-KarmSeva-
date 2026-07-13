const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

// router.put("/verify/:id", auth, async (req, res) => {
//   const admin = req.user;

//   if (admin.role !== "admin")
//     return res.status(403).json({ msg: "Not admin" });

//   const user = await User.findByIdAndUpdate(
//     req.params.id,
//     { isVerified: true },
//     { new: true }
//   );

//   res.json(user);
// });

// router.put("/verify/:id", auth, async (req, res) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ msg: "Not admin" });
//   }

//   const user = await User.findById(req.params.id);

//   user.isVerified = true;

//   user.notifications.push({
//     message: "🎉 Your account has been verified by WorkConnect"
//   });

//   await user.save();

//   res.json(user);
// });

router.put("/verify/:id", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Not admin");
  }

  const user = await User.findById(req.params.id);

  user.isVerified = true;

  user.notifications.push({
    message: `🎉 Your ${user.role} account has been verified by WorkConnect`,
    type: "verification"
  });

  await user.save();

  res.json(user);
});

// GET ALL USERS (user + worker)
router.get("/all-users", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json("Not admin");
    }

    const users = await User.find(); // all users
    res.json(users);

  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
});

router.get("/workers", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Not admin" });
  }

  // const workers = await User.find({ role: "worker" });
  const users = await User.find({
  role: { $in: ["worker", "user"] }
});
  res.json(workers);
});
module.exports = router;