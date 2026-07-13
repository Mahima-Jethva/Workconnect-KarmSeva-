// // function Login() {
// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Login Page</h2>
// //     </div>
// //   );
// // }

// // export default Login;
// import { useState } from "react";
// import axios from "axios";
// import "../styles/login.css";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // const handleLogin = async () => {
//   //   try {
//   //     const res = await axios.post("http://localhost:5000/api/auth/login", {
//   //       email,
//   //       password,
//   //     });

//   //     alert("Login Successful");
//   //     console.log(res.data);

//   //     localStorage.setItem("token", res.data.token);
//   //   } catch (err) {
//   //     alert("Login Failed");
//   //   }
//   // };
// //   const handleLogin = async () => {
// //   try {
// //     const res = await axios.post("http://localhost:5000/api/auth/login", {
// //       email,
// //       password,
// //     });

// //     console.log("LOGIN RESPONSE:", res.data);

// //     // ✅ Save token
// //     localStorage.setItem("token", res.data.token);

// //     // ✅ Role-based redirect
// //     if (res.data.role === "admin") {
// //       window.location.href = "/admin-dashboard";
// //     } else if (res.data.role === "worker") {
// //       window.location.href = "/worker-dashboard";
// //     } else {
// //       window.location.href = "/";
// //     }

// //   } catch (err) {
// //     console.log(err.response?.data);
// //     alert("Login Failed");
// //   }
// // };

// //   const handleLogin = async () => {
// //   try {
// //     const res = await axios.post("http://localhost:5000/api/auth/login", {
// //       email,
// //       password,
// //     });

// //     console.log("RESPONSE:", res.data);

// //     // SAVE TOKEN
// //     localStorage.setItem("token", res.data.token);

// //     // SIMPLE REDIRECT TEST
// //     window.location.href = "/admin-dashboard";

// //   } catch (err) {
// //     console.log("ERROR:", err.response?.data);
// //     alert("Login Failed");
// //   }
// // };

// const handleLogin = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password,
//     });

//     console.log("USER LOGIN:", res.data);

//     localStorage.setItem("token", res.data.token);

//     // ROLE BASED REDIRECT
//     if (res.data.role === "admin") {
//       window.location.href = "/admin-dashboard";
//     } else if (res.data.role === "worker") {
//       window.location.href = "/"; // later worker dashboard
//     } else {
//       window.location.href = "/";
//     }

//   } catch (err) {
//     console.log(err.response?.data);
//     alert("Login Failed");
//   }
// };

//   return (
//     <div className="login-container">

//       <div className="login-box">
//         <h2>Login to WorkConnect</h2>

//         <input
//           type="email"
//           placeholder="Enter Email"
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button onClick={handleLogin}>Login</button>

//         <p className="note">
//           Don't have an account? Register later
//         </p>
//       </div>

//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import axios from "axios";
// import loginchoice from "LoginChoice.js";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleLogin = async () => {
  //   try {
  //     const res = await axios.post("http://localhost:5000/api/auth/login", {
  //       email,
  //       password,
  //     });

  //     console.log("LOGIN:", res.data);

  //     // save token
  //     localStorage.setItem("token", res.data.token);

  //     // redirect based on role
  //     if (res.data.role === "admin") {
  //       window.location.href = "/admin-dashboard";
  //     } else if (res.data.role === "worker") {
  //       window.location.href = "/";
  //     } else {
  //       window.location.href = "/";
  //     }

  //   } catch (err) {
  //     console.log(err.response?.data);
  //     alert(err.response?.data || "Login Failed");
  //   }
  // };

//   const handleLogin = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password,
//     });

//     alert("Login Successful");

//     // store token (if exists)
//     localStorage.setItem("token", res.data.token);

//     // 🔥 ROLE BASED REDIRECT
//     if (res.data.role === "admin") {
//       window.location.href = "/admin-dashboard";
//     } 
//     else if (res.data.role === "worker") {
//       window.location.href = "/worker-dashboard";
//     } 
//     else {
//       // window.location.href = "/workers";
//       window.location.href = "/user-dashboard";
//     }

//   } catch (err) {
//     alert(err.response?.data || "Login Failed");
//   }
// };

//   const handleLogin = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password,
//     });

//     console.log(res.data);

//     localStorage.setItem("user", JSON.stringify({
//       id: res.data.user._Id,
//       role: res.data.role
//     })); 
//     // ✅ Save token
//     // localStorage.setItem("token", res.data.token);
//     // localStorage.setItem("userId", res.data.userId);

//     // ✅ SUCCESS MESSAGE
//     alert("Login Successful");
//     localStorage.setItem("token", res.data.token);
//     // localStorage.setItem("userId", res.data.userId);
//     localStorage.setItem("userId", res.data.user._id);
//     // console.log("Saved UserID:", res.data.userId);

//     //  ADD THIS
 

//     // ✅ ROLE BASED REDIRECT
//   //   if (res.data.role === "admin") {
//   //     window.location.href = "/admin-dashboard";
//   //   } 
//   //   else if (res.data.role === "worker") {
//   // window.location.href = "/worker-dashboard";
//   // }
//   //   else if (res.data.role === "user") {
//   //     window.location.href = "/workers";
//   //   } 
//   //   else if (res.data.role === "worker") {
//   //     window.location.href = "/notifications";
//   //   }


//   if (res.data.role === "admin") {
//       window.location.href = "/admin-dashboard";
//     } 
//     else if (res.data.role === "worker") {
//       window.location.href = "/worker-dashboard";
//     } 
//     else {
//       // window.location.href = "/workers";
//       window.location.href = "/notifications";
//     }

//   } catch (err) {
//     console.log(err.response?.data);

//     // ❗ CLEAN ERROR MESSAGE (NO CONFUSION)
//     if (err.response?.data === "User not found") {
//       alert("Email not registered");
//     } 
//     else if (err.response?.data === "Wrong password") {
//       alert("Incorrect password");
//     } 
//     else if (err.response?.data === "Wait for admin verification") {
//       alert("Account not verified yet");
//     } 
//     else {
//       alert("Login failed. Try again.");
//     }
//   }
// };


const handleLogin = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    console.log("LOGIN RESPONSE:", res.data);

    // ✅ SAFE SAVE (no crash)
    if (!res.data || !res.data.token || !res.data.user) {
      throw new Error("Invalid response from server");
    }

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userId", res.data.user._id);

    localStorage.setItem("user", JSON.stringify({
      id: res.data.user._id,
      role: res.data.role
    }));

    alert("Login Successful");

    // ✅ redirect
    if (res.data.role === "admin") {
      window.location.href = "/admin-dashboard";
    } else if (res.data.role === "worker") {
      window.location.href = "/worker-dashboard";
    } else {
      window.location.href = "/user-dashboard";
    }

  } catch (err) {
    console.log("LOGIN ERROR:", err);

    if (err.response?.data === "User not found") {
      alert("Email not registered");
    } else if (err.response?.data === "Wrong password") {
      alert("Incorrect password");
    } else if (err.response?.data === "Wait for admin verification") {
      alert("Account not verified yet");
    } else {
      alert("Login failed. Try again.");
    }
  }
};


  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login to KarmSeva</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;