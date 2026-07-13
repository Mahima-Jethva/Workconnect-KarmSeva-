// // // import { useEffect, useState } from "react";
// // // import axios from "axios";

// // // function Profile() {
// // //   const [user, setUser] = useState(null);

// // //   useEffect(() => {
// // //     fetchProfile();
// // //   }, []);

// // //   const fetchProfile = async () => {
// // //     try {
// // //       const userId = localStorage.getItem("userId");

// // //       const res = await axios.get(
// // //         `http://localhost:5000/api/workers/profile/${userId}`
// // //       );

// // //       setUser(res.data);

// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   if (!user) return <p>Loading...</p>;

// // //   return (
// // //     <div style={{ padding: "30px" }}>
// // //       <h2>My Profile</h2>

// // //       <p><b>Name:</b> {user.name}</p>
// // //       <p><b>Email:</b> {user.email}</p>
// // //       <p><b>Role:</b> {user.role}</p>

// // //       {user.role === "worker" && (
// // //         <>
// // //           <p><b>Skills:</b> {user.skills?.join(", ")}</p>
// // //           <p><b>Price:</b> ₹{user.price}</p>
// // //           <p><b>Experience:</b> {user.experience}</p>
// // //         </>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default Profile;

// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function Profile() {
// //   const [user, setUser] = useState(null);
// //   const token = localStorage.getItem("token");

// //   useEffect(() => {
// //     fetchProfile();
// //   }, []);

// //   const fetchProfile = async () => {
// //     try {
// //       const res = await axios.get(
// //         "http://localhost:5000/api/workers/my-profile",
// //         {
// //           headers: { authorization: token }
// //         }
// //       );

// //       setUser(res.data);

// //     } catch (err) {
// //       console.log(err);
// //     }
// //   };

// //   if (!user) return <p>Loading...</p>;

// //   return (
// //     <div style={{ padding: "30px" }}>
// //       <h2>My Profile</h2>

// //       <p><b>Name:</b> {user.name}</p>
// //       <p><b>Email:</b> {user.email}</p>
// //       <p><b>Role:</b> {user.role}</p>

// //       {user.role === "worker" && (
// //         <>
// //           <p><b>Skills:</b> {user.skills?.join(", ")}</p>
// //           <p><b>Price:</b> ₹{user.price}</p>
// //           <p><b>Experience:</b> {user.experience}</p>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default Profile;
// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../styles/profile.css";

// function Profile() {
//   const [user, setUser] = useState(null);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/workers/my-profile", {
//       headers: { authorization: token }
//     })
//     .then(res => setUser(res.data))
//     .catch(err => console.log(err));
//   }, []);

//   if (!user) return <p>Loading...</p>;

//   return (
//     <div className="profile-container">
//       <div className="profile-card">

//         <div className="profile-header">
//           <div className="avatar">
//             {user.name.charAt(0).toUpperCase()}
//           </div>
//           <h2>{user.name}</h2>
//           <p>{user.email}</p>
//         </div>

//         <div className="profile-details">
//           <p><b>Role:</b> {user.role}</p>

//           {user.role === "worker" && (
//             <>
//               <p><b>Skills:</b> {user.skills?.join(", ")}</p>
//               <p><b>Price:</b> ₹{user.price}</p>
//               <p><b>Experience:</b> {user.experience}</p>
//             </>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Profile;

import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);

  // const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  // useEffect(() => {
  //   const fetchProfile = async () => {
  //     try {
  //       const res = await axios.get(
  //         `http://localhost:5000/api/user/${userId}`,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       );

  //       setUser(res.data);
  //     } catch (err) {
  //       console.log("Profile fetch error:", err);
  //     }
  //   };

  //   if (userId && token) {
  //     fetchProfile();
  //   }
  // }, [userId, token]);
//   useEffect(() => {
//   axios.get("http://localhost:5000/api/workers/my-profile", {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   })
//   .then(res => {
//     console.log("PROFILE DATA:", res.data); // 🔍 debug
//     setUser(res.data);
//   })
//   .catch(err => {
//     console.log("Profile fetch error:", err);
//   });
// }, [token]);
  useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/workers/my-profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("PROFILE:", res.data); // 👈 important
      setUser(res.data);
    }
    catch (err) {
  console.log("FULL ERROR:", err);
  console.log("ERROR DATA:", err.response?.data);

  alert(JSON.stringify(err.response?.data));
}
    // catch (err) {
    //   console.log("ERROR FULL:", err);
    //   console.log("ERROR DATA:", err.response?.data);
    //   alert(err.response?.data || "Backend error");
    // }
    // } catch (err) {
    //   console.log("PROFILE ERROR:", err.response?.data || err.message);
    // }
  };

  if (token) {
    fetchProfile();
  }
}, [token]);

  if (!user) return <h3>Loading Profile...</h3>;

  // return (
  //   <div style={{ padding: "20px" }}>
  //     <h2>Profile Page</h2>

  //     <p><b>Name:</b> {user.name}</p>
  //     <p><b>Email:</b> {user.email}</p>
  //     <p><b>Role:</b> {user.role}</p>
  //   </div>
  // );
  return (
  <div style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "40px"
  }}>
    <div style={{
      width: "350px",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      textAlign: "center",
      background: "#fff"
    }}>
      
      <div style={{
        width: "70px",
        height: "70px",
        borderRadius: "50%",
        background: "#007bff",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "28px",
        margin: "0 auto 10px"
      }}>
        {user.name?.charAt(0).toUpperCase()}
      </div>

      <h2>{user.name}</h2>
      <p style={{ color: "gray" }}>{user.email}</p>

      <hr />

      <p><b>Role:</b> {user.role}</p>

      {user.role === "worker" && (
        <>
          <p><b>Skills:</b> {user.skills?.join(", ")}</p>
          <p><b>Price:</b> ₹{user.price}</p>
          <p><b>Experience:</b> {user.experience}</p>
        </>
      )}

    </div>
  </div>
);
}

export default Profile;