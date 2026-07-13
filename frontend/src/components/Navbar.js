// // // import { Link } from "react-router-dom";
// // // import "../styles/navbar.css";

// // // function Navbar() {
// // //   return (
// // //     <nav className="nav">
// // //       <h2>WorkConnect</h2>

// // //       <div>
// // //         <Link to="/">Home</Link>
// // //         <Link to="/about">About</Link>
// // //         <Link to="/login">Login</Link>
// // //       </div>
// // //     </nav>
// // //   );
// // // }

// // // export default Navbar;

// // import { Link } from "react-router-dom";
// // import "../styles/navbar.css";

// // function Navbar() {
// //   return (
// //     <nav className="nav">

// //       <div className="nav-left">
// //         <h2>WorkConnect</h2>
// //         <Link to="/">Home</Link>
// //         <Link to="/about">About</Link>
// //         <Link to="/">Find Workers</Link>
// //       </div>

// //       <div className="nav-right">
// //         {/* <span className="lang">🌐</span> */}
// //         {/* <Link to="/login">Login</Link> */}
// //         <Link to="/choose-login">Login</Link>
// //       </div>

// //     </nav>
// //   );
// // }

// // export default Navbar;


// import { Link } from "react-router-dom";
// import "../styles/navbar.css";

// function Navbar() {

//   const handleLogout = () => {
//   localStorage.clear();
//   window.location.href = "/login";
//   };

//   return (
//     <div className="navbar">
//       <div className="logo">KarmSeva</div>

//       <div className="nav-links">
//         <Link to="/">Home</Link>
//         <Link to="/workers">Find Workers</Link>
//         <Link to="/about">About</Link>
//       </div>

//       <div className="nav-right">
//         <span className="lang">🌐</span>
//         <Link to="/choose-login">Login</Link>
//         <button onClick={handleLogout} className="logout-btn">
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

// import { useState , useNavigate} from "react";
// import { useState , useNavigate} from "react";

import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios"; 
import "../styles/navbar.css";
import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  // const [lang, setLang] = useState("EN");
  const [showMenu, setShowMenu] = useState(false);
  const [count, setCount] = useState(0);

  // useEffect(() => {
  // const userId = localStorage.getItem("userId");

//   if (!userId) return;

//   axios
//     .get(`http://localhost:5000/api/users/notifications/${userId}`)
//     .then((res) => {
//       setCount(res.data.length);
//     })
//     .catch((err) => console.log(err));
// }, []);
      useEffect(() => {
  const userId = localStorage.getItem("userId");

  if (!userId) return;

  axios
    .get(`http://localhost:5000/api/users/notifications/${userId}`)
    .then((res) => {
      setCount(res.data.length || 0);
    })
    .catch((err) => console.log(err));
}, []);
  // const handleLogout = () => {
  //   localStorage.clear();
  //   window.location.href = "/login";
  // };
  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  localStorage.removeItem("user");
  window.location.href = "/choose-login";
};

  // const changeLanguage = (lang) => {
  //   localStorage.setItem("lang", lang);
  //   alert(`Language changed to ${lang}`);
  // };
  const goToDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return;

  if (user.role === "admin") {
    navigate("/admin-dashboard");
  } else if (user.role === "worker") {
    navigate("/worker-dashboard");
  } else {
    navigate("/user-dashboard");
  }
};

//     const logout = () => {
//   localStorage.clear();
//   window.location.href = "/login";
// };

  const isLoggedIn = !!localStorage.getItem("token");
  
  return (
    <nav className="navbar">

      {/* LEFT LOGO */}
      {/* <div className="logo">KarmSeva</div> */}
      <h2 className="logo" onClick={() => navigate("/")}>
        KarmSeva
      </h2>

      {/* CENTER MENU */}
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/workers">Find Workers</a>
        <a href="/about">About</a>
      </div>

      {/* RIGHT SECTION */}
      <div className="nav-right">

        {/* 🌐 Language Dropdown */}
        {/* <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="lang-dropdown"
        >
          <option value="EN">English</option>
          <option value="HI">Hindi</option>
          <option value="MR">Marathi</option>
        </select> */}
        {/* <select onChange={(e) => changeLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="mr">Marathi</option>
        </select> */}

          {/* <div style={{ position: "relative" }}>
          <FaUserCircle 
            size={28} 
            style={{ cursor: "pointer", marginLeft: "15px" }} 
            onClick={() => setShowMenu(!showMenu)}
          />

          {showMenu && (
            <div style={{
              position: "absolute",
              top: "35px",
              right: "0",
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              width: "150px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}>
              <p 
                style={{ cursor: "pointer", margin: "5px 0" }}
                onClick={() => window.location.href = "/profile"}
              >
                View Profile
              </p>

              <p 
                style={{ cursor: "pointer", color: "red", margin: "5px 0" }}
                onClick={handleLogout}
              >
                Logout
              </p>
            </div>
          )}
        </div>

          
        {/* Login / Logout */}
        {/* {!localStorage.getItem("token") ? (
          <a href="/choose-login" className="login-btn">Login</a>
        ) : (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        )} */}
        

        {/* {!isLoggedIn ? (
          <a href="/choose-login" className="login-btn">Login</a>
        ) : (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        )}
      </div> */} 

      <div style={{ position: "relative" }}>
  <FaUserCircle
    size={28}
    style={{ cursor: "pointer", marginLeft: "15px" }}
    onClick={() => setShowMenu(!showMenu)}
  />

  {/* 🔴 Notification Count */}
  {count > 0 && (
    <span style={{
      position: "absolute",
      top: "-5px",
      right: "-5px",
      background: "red",
      color: "#fff",
      borderRadius: "50%",
      padding: "2px 6px",
      fontSize: "12px"
    }}>
      {count}
    </span>
  )}

  {/* ✅ DROPDOWN (ONLY WHEN CLICKED) */}
  {/* {showMenu && (
    <div style={{
      position: "absolute",
      top: "35px",
      right: "0",
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "10px",
      width: "150px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <p
        style={{ cursor: "pointer", margin: "5px 0" }}
        onClick={() => navigate("/profile")}
      >
        View Profile
      </p>

      {/* <p
        style={{ cursor: "pointer", color: "red", margin: "5px 0" }}
        onClick={handleLogout}
      >
        Logout
      </p> */}
      {/* {!isLoggedIn ? (
        <a href="/choose-login" className="login-btn">Login</a>
      ) : (
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      )}
    </div>
  )} */} 

  {showMenu && (
  <div style={{
    position: "absolute",
    top: "35px",
    right: "0",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    width: "150px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }}>

    {/* ✅ ADD THIS */}
    <p
      style={{ cursor: "pointer", margin: "5px 0" }}
      onClick={() => navigate("/notifications")}
    >
      Notifications
    </p>

    <p
      style={{ cursor: "pointer", margin: "5px 0" }}
      onClick={goToDashboard}
    >
      Dashboard
    </p>

    <p
      style={{ cursor: "pointer", margin: "5px 0" }}
      onClick={() => navigate("/profile")}
    >
      View Profile
    </p>

    {!isLoggedIn ? (
      <a href="/choose-login" className="login-btn">Login</a>
    ) : (
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    )}
  </div>
)}
    </div>
    </div>
    </nav>
  );
}

export default Navbar;