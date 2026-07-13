// // // const express = require("express");
// // // const router = express.Router();
// // // const bcrypt = require("bcryptjs");
// // // const jwt = require("jsonwebtoken");
// // // const User = require("../models/User");

// // // router.get("/create-admin", async (req, res) => {
// // //   const bcrypt = require("bcryptjs");

// // //   try {
// // //     const hashedPassword = await bcrypt.hash("123456", 10);

// // //     const admin = new User({
// // //       name: "Admin",
// // //       email: "admin@gmail.com",
// // //       password: hashedPassword,
// // //       role: "admin",
// // //       isVerified: true
// // //     });

// // //     await admin.save();

// // //     res.send("Admin Created");
// // //   } catch (err) {
// // //     console.log(err);
// // //     res.send("Error creating admin");
// // //   }
// // // });

// // // // router.post("/register", async (req, res) => {
// // // //   const { name, email, password, role } = req.body;

// // // //   const hashed = await bcrypt.hash(password, 10);

// // // //   const user = await User.create({
// // // //     name,
// // // //     email,
// // // //     password: hashed,
// // // //     role,
// // // //     isVerified: role === "admin" ? true : false
// // // //   });

// // // //   res.json(user);
// // // // });

// // // router.post("/login", async (req, res) => {
// // //   const { email, password } = req.body;

// // //   const user = await User.findOne({ email });

// // //   if (!user) return res.status(400).json({ msg: "User not found" });

// // //   const match = await bcrypt.compare(password, user.password);
// // //   if (!match) return res.status(400).json({ msg: "Wrong password" });

// // //   const token = jwt.sign(
// // //     { id: user._id, role: user.role },
// // //     "secret123"
// // //   );

// // //   res.json({ token, user });
// // // });

// // // // CREATE ADMIN DIRECTLY


// // // module.exports = router;

// // const express = require("express");
// // const router = express.Router();
// // const User = require("../models/User");
// // const bcrypt = require("bcryptjs");
// // const jwt = require("jsonwebtoken");

// // // REGISTER
// // router.post("/register", async (req, res) => {
// //   try {
// //     const { name, email, password, role } = req.body;

// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     const user = new User({
// //       name,
// //       email,
// //       password: hashedPassword,
// //       role,
// //       isVerified: false
// //     });

// //     await user.save();

// //     res.json({ msg: "Registered" });

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json({ msg: "Error" });
// //   }
// // });

// // // LOGIN
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const user = await User.findOne({ email });

// //     if (!user) return res.status(400).json({ msg: "User not found" });

// //     const isMatch = await bcrypt.compare(password, user.password);

// //     if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

// //     const token = jwt.sign({ id: user._id }, "secretkey");

// //     res.json({
// //       token,
// //       role: user.role,
// //       isVerified: user.isVerified
// //     });

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json({ msg: "Error" });
// //   }
// // });

// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     // 1. Check user
// //     const user = await User.findOne({ email });
// //     if (!user) {
// //       return res.status(400).json("User not found");
// //     }

// //     // 2. Compare password
// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) {
// //       return res.status(400).json("Wrong password");
// //     }

// //     // 3. Send response
// //     res.json({
// //       message: "Login success",
// //       role: user.role
// //     });

//   router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Check user
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json("User not found");

//     // Check password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json("Wrong password");

//     // Create token
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       "secret123"
//     );

//     // Send response
//     res.json({
//       token,
//       role: user.role,
//       isVerified: user.isVerified
//     });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });

// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).json("Server error");
// //   }
// // });

// module.exports = router;

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ✅ REGISTER
// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password, role, skills, price, experience } = req.body;

//     // check if user exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json("User already exists");
//     }

//     // hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // create user
//     const user = new User({
//       name,
//       email,
//       password: hashedPassword,
//       role,
//       skills,
//       price,
//       experience,
//       isVerified: role === "user" ? true : false
//     });

//     await user.save();

//     res.json("Registered Successfully");

//   } catch (err) {
//     console.log(err);
//     res.status(500).json("Server error");
//   }
// });


router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, skills, price, experience } = req.body;

    // check existing
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json("User already exists");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    let user;

    // 👇 DIFFERENT LOGIC
    if (role === "worker") {
      user = new User({
        name,
        email,
        password: hashedPassword,
        role,
        skills,
        price,
        experience,
        isVerified: false
      });
    } else {
      user = new User({
        name,
        email,
        password: hashedPassword,
        role: "user",
        isVerified: false
      });
    }

    await user.save();

    res.json("Registered Successfully");

  } catch (err) {
    console.log("REGISTER ERROR:", err); // 🔥 IMPORTANT
    res.status(500).json("Server error");
  }
});

// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json("Wrong password");
    // if (!user.isVerified) {
    //   return res.status(403).json("Wait for admin verification");
    // }
    // ❗ only block user & worker, NOT admin
if (user.role !== "admin" && !user.isVerified) {
  return res.status(403).json("Wait for admin verification");
}

    // create token
    const token = jwt.sign(
      // { id: user._id, role: user.role },
      // "secret123"
        { id: user._id, role: user.role },
      "secretkey",   // ⚠️ MUST MATCH auth.js
      { expiresIn: "7d" }
    );

    res.json({
      token,
      role: user.role,
      isVerified: user.isVerified,
      user: user,
      userId: user._id   // ✅ ADD THIS
    });

  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
});

module.exports = router;