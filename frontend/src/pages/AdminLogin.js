// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../styles/adminlogin.css";

// function AdminLogin() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//     const login = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password
//     });

//     console.log("SUCCESS:", res.data);
//     alert("Login success");

//   } catch (err) {
//     console.log("ERROR:", err.response?.data);
//     alert(err.response?.data || "Login failed");
//   }
// };

// //     const login = async () => {
// //   try {
// //     const res = await axios.post("http://localhost:5000/api/auth/login", form);

// //     console.log(res.data); // 🔥 ADD THIS

// //     if (res.data.role !== "admin") {
// //       alert("Not an admin!");
// //       return;
// //     }

// //     localStorage.setItem("token", res.data.token);
// //     navigate("/admin-dashboard");

// //   } catch (err) {
// //     console.log(err.response?.data); // 🔥 ADD THIS
// //     alert("Login failed");
// //   }
// // };
// //   const login = async () => {
// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", form);

// //       if (res.data.role !== "admin") {
// //         alert("Not an admin!");
// //         return;
// //       }

// //       localStorage.setItem("token", res.data.token);
// //       navigate("/admin-dashboard");

// //     } catch {
// //       alert("Login failed");
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "50px", textAlign: "center" }}>
// //       <h2>Admin Login</h2>

// //       <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
// //       <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br /><br />

// //       <button onClick={login}>Login</button>
// //     </div>
// //   );

//     return (
//   <div className="admin-container">
//     <div className="admin-box">

//       <h2>Admin Login</h2>

//       <input name="email" placeholder="Email" onChange={handleChange} />
//       <input name="password" type="password" placeholder="Password" onChange={handleChange} />

//       <button onClick={login}>Login</button>

//     </div>
//   </div>
// );
// }

// export default AdminLogin;

import { useState } from "react";
import axios from "axios";
import "../styles/adminlogin.css";

function AdminLogin() {

  // const [form, setForm] = useState({
  //   email: "",
  //   password: ""
  // });

  // const handleChange = (e) => {
  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value
  //   });
  // };

  // const login = async () => {
  //   try {
  //     const res = await axios.post("http://localhost:5000/api/auth/login", {
  //       email: form.email,
  //       password: form.password
  //     });

  //     console.log(res.data);
  //     alert("Login Success");

  //     // redirect if admin
  //     if (res.data.role === "admin") {
  //       window.location.href = "/admin-dashboard";
  //     } else {
  //       alert("Not an admin");
  //     }

  //   } catch (err) {
  //     console.log(err.response?.data);
  //     alert(err.response?.data || "Login failed");
  //   }
  // };

//   const login = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email: form.email,
//       password: form.password
//     });

//     console.log("ADMIN LOGIN:", res.data);

//     // SAVE TOKEN
//     localStorage.setItem("token", res.data.token);

//     // CHECK ROLE
//     if (res.data.role === "admin") {
//       window.location.href = "/admin-dashboard";
//     } else {
//       alert("Not an admin");
//     }

//   } catch (err) {
//     console.log(err.response?.data);
//     alert("Login failed");
//   }
// };

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    // store data
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userId", res.data.userId);

    alert("Login Successful");

    // redirect
    window.location.href = "/admin-dashboard";

  } catch (err) {
    console.log(err);
    alert("Login failed");
  }
};

// const login = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email: form.email,
//       password: form.password
//     });

//     console.log("ADMIN:", res.data);

//     localStorage.setItem("token", res.data.token);

//     if (res.data.role === "admin") {
//       window.location.href = "/admin-dashboard";
//     } else {
//       alert("Not an admin");
//     }

//   } catch (err) {
//     console.log(err.response?.data);
//     alert(err.response?.data || "Login failed");
//   }
// };

  // return (
  //   <div className="admin-container">
  //     <h2>Admin Login</h2>

  //     <input
  //       type="email"
  //       name="email"
  //       placeholder="Enter Email"
  //       value={form.email}
  //       onChange={handleChange}
  //     />

  //     <input
  //       type="password"
  //       name="password"
  //       placeholder="Enter Password"
  //       value={form.password}
  //       onChange={handleChange}
  //     />

  //     <button onClick={login}>Login</button>
  //   </div>
  // );

//   return (
//   <div className="admin-container">
    
//     <div className="admin-box">

//       <h2>Admin Panel</h2>
//       <p className="subtitle">Login to manage workers</p>

//       <input
//         type="email"
//         name="email"
//         placeholder="Enter Email"
//         value={form.email}
//         onChange={handleChange}
//       />

//       <input
//         type="password"
//         name="password"
//         placeholder="Enter Password"
//         value={form.password}
//         onChange={handleChange}
//       />

//       <button onClick={login}>
//         Login as Admin
//       </button>

//     </div>

//   </div>
// );

//   return (
//   <div className="center">
//     <div className="card">
//       <h2>Admin Login</h2>

//       <input
//         name="email"
//         type="email"
//         placeholder="Email"
//         onChange={handleChange}
//       />

//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//       />

//       <button onClick={login}>Login</button>
//     </div>
//   </div>
// );
return (
  <div className="admin-login-container">
    <div className="admin-login-box">

      <h2>Admin Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  </div>
);
}

export default AdminLogin;