// // const express = require("express");
// // const router = express.Router();
// // const auth = require("../middleware/auth");
// // const User = require("../models/User");

// // // router.get("/notifications", auth, async (req, res) => {
// // //   const user = await User.findById(req.user.id);
// // //   res.json(user.notifications);
// // // });

// // // router.get("/all", async (req, res) => {
// // //   const users = await User.find({
// // //     role: "user",
// // //     isVerified: true
// // //   });

// // //   res.json(users);
// // // });
// // router.post("/notify", async (req, res) => {
// //   try {
// //     const { userId, message } = req.body;

// //     const note = new Notification({
// //       userId,
// //       message,
// //     });

// //     await note.save();

// //     res.json("Notification saved");
// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json("Error saving notification");
// //   }
// // });


// // router.get("/notifications", auth, async (req, res) => {
// //   try {
// //     const user = await User.findById(req.user.id);

// //     if (!user) return res.status(404).json("User not found");

// //     res.json(user.notifications);

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json("Server error");
// //   }
// // });

// // router.get("/:id/notifications", async (req, res) => {
// //   try {
// //     const user = await User.findById(req.params.id);

// //     if (!user) return res.status(404).json("User not found");

// //     res.json(user.notifications);

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json("Server error");
// //   }
// // });


// // // ✅ GET USER NOTIFICATIONS
// // // router.get("/notifications/:userId", async (req, res) => {
// // //   try {
// // //     const user = await User.findById(req.params.userId);

// // //     if (!user) {
// // //       return res.status(404).json("User not found");
// // //     }

// // //     res.json(user.notifications);

// // //   } catch (err) {
// // //     console.log(err);
// // //     res.status(500).json("Error fetching notifications");
// // //   }
// // // });

// // // ✅ GET USER NOTIFICATIONS
// // router.get("/notifications/:userId", async (req, res) => {
// //   try {
// //     console.log("API HIT"); // 🔥 debug

// //     const user = await User.findById(req.params.userId);

// //     if (!user) {
// //       return res.status(404).json("User not found");
// //     }

// //     res.json(user.notifications);

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json("Error fetching notifications");
// //   }
// // });

// // router.get("/notifications/:userId", async (req, res) => {
// //   try {
// //     const notes = await Notification.find({
// //       userId: req.params.userId,
// //     });

// //     res.json(notes);
// //   } catch (err) {
// //     res.status(500).json("Server Error");
// //   }
// // });

// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const auth = require("../middleware/auth");
// const User = require("../models/User");

// // ✅ CREATE NOTIFICATION (push inside user)
// router.post("/notify", async (req, res) => {
//   try {
//     const { userId, message } = req.body;

//     const user = await User.findById(userId);

//     if (!user) return res.status(404).json("User not found");

//     user.notifications.push({ message });

//     await user.save();

//     res.json("Notification saved");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error saving notification");
//   }
// });

// // ✅ GET USER NOTIFICATIONS (main route you use)
// router.get("/notifications/:userId", async (req, res) => {
//   try {
//     console.log("API HIT");

//     const user = await User.findById(req.params.userId);

//     if (!user) {
//       return res.status(404).json("User not found");
//     }

//     res.json(user.notifications);

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Error fetching notifications");
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ✅ GET USER NOTIFICATIONS (ONLY THIS ROUTE)
router.get("/notifications/:userId", async (req, res) => {
  try {
    console.log("API HIT:", req.params.userId); // debug

    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json("User not found");
    }

    res.json(user.notifications);

  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
});

// router.put("/notifications/read/:userId/:index", async (req, res) => {
//   const user = await User.findById(req.params.userId);

//   user.notifications.splice(req.params.index, 1);

//   await user.save();

//   res.json("Marked as read");
// });

router.put("/notifications/read/:userId/:index", async (req, res) => {
  const user = await User.findById(req.params.userId);

  if (!user) return res.status(404).json("User not found");

  user.notifications[req.params.index].read = true;

  await user.save();

  res.json("Marked as read");
});

router.delete("/notifications/clear/:userId", async (req, res) => {
  const user = await User.findById(req.params.userId);

  user.notifications = [];

  await user.save();

  res.json("All deleted");
});
// router.delete("/notifications/:userId/:index", async (req, res) => {
//   console.log("DELETE API HIT", req.params);
//   const user = await User.findById(req.params.userId);

//   if (!user) return res.status(404).json("User not found");

//   user.notifications.splice(req.params.index, 1);

//   await user.save();

//   res.json("Deleted one");
// });

// router.delete("/notifications/:userId/:index", async (req, res) => {
//   try {
//     const user = await User.findById(req.params.userId);

//     if (!user) return res.status(404).json("User not found");

//     const index = Number(req.params.index);

//     if (index < 0 || index >= user.notifications.length) {
//       return res.status(400).json("Invalid index");
//     }

//     user.notifications.splice(index, 1);

//     await user.save();

//     res.json("Deleted successfully");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });
router.delete("/notifications/:userId/:index", async (req, res) => {
  console.log("DELETE HIT");

  const user = await User.findById(req.params.userId);
  if (!user) return res.status(404).json("User not found");

  const index = Number(req.params.index);

  user.notifications.splice(index, 1);
  await user.save();

  res.json("Deleted");
});
// ✅ DELETE SINGLE NOTIFICATION
// router.delete("/notifications/:userId/:index", async (req, res) => {
//   const user = await User.findById(req.params.userId);

//   user.notifications.splice(req.params.index, 1);

//   await user.save();

//   res.json("Deleted one notification");
// });

module.exports = router;