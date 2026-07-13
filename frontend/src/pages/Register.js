// // import { useState } from "react";
// // import axios from "axios";
// // import "../styles/register.css";

// // function Register() {
// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     password: "",
// //     address: "",
// //     role: "user"
// //   });

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const register = async () => {
// //     try {
// //       await axios.post("http://localhost:5000/api/auth/register", form);
// //       alert("Registered Successfully");
// //     } catch {
// //       alert("Error");
// //     }
// //   };

// //   axios.post("http://localhost:5000/api/auth/register", {
// //   name,
// //   email,
// //   password,
// //   role: "admin"
// // });
// //   return (
// //     <div className="register-container">

// //       <div className="register-box">
// //         <h2>Create Account</h2>

// //         <input name="name" placeholder="Full Name" onChange={handleChange} />
// //         <input name="email" placeholder="Email" onChange={handleChange} />
// //         <input name="phone" placeholder="Phone Number" onChange={handleChange} />
// //         <input name="password" type="password" placeholder="Password" onChange={handleChange} />
// //         <input name="address" placeholder="Address (Optional)" onChange={handleChange} />

// //         <select name="role" onChange={handleChange}>
// //           <option value="user">User</option>
// //           <option value="worker">Worker</option>
// //         </select>

// //         <button onClick={register}>Register</button>

// //         <p className="note">Already have an account? Login</p>
// //       </div>

// //     </div>
// //   );
// // }

// // export default Register;

// import { useState } from "react";
// import axios from "axios";
// import "../styles/register.css";

// function Register() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const register = async () => {
//     try {
//       await axios.post("http://localhost:5000/api/auth/register", {
//         ...form,
//         role: "user"
//       });

//       alert("Registered Successfully");
//     } catch {
//       alert("Error in Register");
//     }
//   };

// //   return (
// //     <div style={{ padding: "50px", textAlign: "center" }}>
// //       <h2>User Register</h2>

// //       <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
// //       <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
// //       <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br /><br />

// //       <button onClick={register}>Register</button>
// //     </div>
// //   );

//   return (
//   <div className="register-container">
//     <div className="register-box">

//       <h2>User Register</h2>

//       <input name="name" placeholder="Name" onChange={handleChange} />
//       <input name="email" placeholder="Email" onChange={handleChange} />
//       <input name="password" type="password" placeholder="Password" onChange={handleChange} />

//       <button onClick={register}>Register</button>

//     </div>
//   </div>
// );
// }

// export default Register;

import { useState } from "react";
import axios from "axios";
import "../styles/register.css";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   const register = async () => {
//     try {
//       await axios.post("http://localhost:5000/api/auth/register", {
//         ...form,
//         role: "admin"
//       });

//       alert("Registered Successfully");
//     } catch (err) {
//       console.log(err);
//       alert("Error in Register");
//     }
//   };

//     const register = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/register", {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       role: "user"
//     });

//     console.log(res.data);  
//     alert("Registered Successfully");

//   } catch (err) {
//     console.log(err.response?.data);  // 🔥 IMPORTANT
//     alert("Error in Register");
//   }
// };

//   const register = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/register", {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       role: "user"
//     });

//     alert("Registered Successfully. Wait for admin verification.");

//     // 👉 REDIRECT AFTER REGISTER
//     window.location.href = "/workers";

//   } catch (err) {
//     console.log(err.response?.data);
//     alert("Error in Register");
//   }
// };

//   const register = async () => {
//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/register", 
//       {
//       name: form.name,
//       email: form.email,
//       password: form.password,
//       role: "user"
//     });

//     alert("Registered Successfully");

//     // ✅ redirect to login
//     window.location.href = "/login";

//   } catch (err) {
//     console.log(err.response?.data);

//     if (err.response?.data === "User already exists") {
//       alert("Email already registered");
//     } else {
//       alert("Registration failed");
//     }
//   }
// };

  const register = async () => {
  try {
    await axios.post("http://localhost:5000/api/auth/register", {
      name: form.name,
      email: form.email,
      password: form.password,
      role: "user"
    });

    alert("Registered Successfully");

    // ✅ redirect to login
    window.location.href = "/login";

  } catch (err) {
    console.log(err.response?.data);
    alert("User needs verification through admin!!"); 

    if (err.response?.data === "User already exists") {
      alert("Email already registered");
    } else {
      alert("Registration failed");
    }
  }
};

  return (
    <div className="register-container">
      <div className="register-box">

        <h2>User Register</h2>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button onClick={register}>Register</button>

      </div>
    </div>
  );
}

export default Register;