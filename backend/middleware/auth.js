// const jwt = require("jsonwebtoken");

// // const auth = (req, res, next) => {
// //   const token = req.headers.authorization;

// //   if (!token) return res.status(401).json({ msg: "No token" });

// //   try {
// //     const decoded = jwt.verify(token, "secret123");
// //     req.user = decoded;
// //     next();
// //   } catch {
// //     res.status(401).json({ msg: "Invalid token" });
// //   }
// // };
// // module.exports = function (req, res, next) {
// //   const token = req.header("authorization");

// //   if (!token) return res.status(401).json("No token");

// //   try {
// //     const verified = jwt.verify(token, "secret123");
// //     req.user = verified;
// //     next();
// //   } catch {
// //     res.status(401).json("Invalid token");
// //   }
// // };

// module.exports = function (req, res, next) {
//   const token = req.header("Authorization");

//   if (!token) {
//     return res.status(401).json({ msg: "No token" });
//   }

//   try {
//     // If token comes like "Bearer xyz"
//     const actualToken = token.startsWith("Bearer ")
//       ? token.split(" ")[1]
//       : token;

//     const decoded = jwt.verify(actualToken, "secretkey");

//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ msg: "Invalid token" });
//   }
// };


// module.exports = auth;

const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "No token" });
  }

  try {
    const actualToken = token.startsWith("Bearer ")
      ? token.split(" ")[1]
      : token;

    const decoded = jwt.verify(actualToken, "secretkey");

    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};

module.exports = auth;