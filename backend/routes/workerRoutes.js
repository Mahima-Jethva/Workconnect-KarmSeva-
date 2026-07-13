// // // const express = require("express");
// // const router = express.Router();
// // const User = require("../models/User");
// // const workers = await User.find({
// //   role: "worker",
// //   isVerified: true
// // });

// // router.get("/", async (req, res) => {
// //   const { skill } = req.query;

// //   const workers = await User.find({
// //     role: "worker",
// //     isVerified: true,
// //     skills: { $regex: skill, $options: "i" },
// //   });

// //   res.json(workers);
// // });

// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const User = require("../models/User");

// // GET VERIFIED WORKERS
// router.get("/all", async (req, res) => {
//   try {
//     const workers = await User.find({
//       role: "worker",
//       isVerified: true
//     });

//     res.json(workers);
//   } catch (err) {
//     res.status(500).json({ msg: "Error" });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

// GET VERIFIED WORKERS
router.get("/all", async (req, res) => {
  try {
    const workers = await User.find({
      role: "worker",
      isVerified: true
    });

    res.json(workers);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error" });
  }

  router.get("/all", async (req, res) => {
  const workers = await User.find({ role: "worker" });
  res.json(workers);
});
});

// // GET PROFILE
// router.get("/profile/:id", async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     res.json(user);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });\
//  GET OWN PROFILE
// router.get("/my-profile", auth, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id); // from token
//     res.json(user);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error");
//   }
// });

//  GET LOGGED-IN USER PROFILE
router.get("/my-profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json("Error fetching profile");
  }
});

module.exports = router;