// // // import { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import "../styles/notifications.css";

// // // function UserDashboard() {
// // //   const [notes, setNotes] = useState([]);
// // //   const userId = localStorage.getItem("userId");

// // // //   useEffect(() => {
// // // //   axios
// // // //     .get(`http://localhost:5000/api/users/notifications/${userId}`)
// // // //     .then((res) => {
// // // //       console.log("NOTIFICATIONS:", res.data); // 🔥 add this
// // // //       setNotifications(res.data);
// // // //     })
// // // //     .catch((err) => console.log(err));
// // // // }, []);

// // // //   useEffect(() => {
// // // //     const fetchNotifications = async () => {
// // // //       try {
// // // //         const userId = localStorage.getItem("userId");

// // // //         const res = await axios.get(
// // // //           `http://localhost:5000/api/users/notifications/${userId}`
// // // //         );

// // // //         setNotes(res.data);

// // // //       } catch (err) {
// // // //         console.log(err);
// // // //       }
// // // //     };

// // // //     fetchNotifications();
// // // //   }, []);

// // // useEffect(() => {
// // //   const fetchNotifications = async () => {
// // //     try {
// // //       const userId = localStorage.getItem("userId");

// // //       const res = await axios.get(
// // //         `http://localhost:5000/api/users/notifications/${userId}`
// // //       );

// // //       console.log("NOTIFICATIONS:", res.data); // ✅ DEBUG

// // //       setNotes(res.data); // ✅ correct state

// // //     } catch (err) {
// // //       console.log(err);
// // //     }
// // //   };

// // //   fetchNotifications();
// // // }, []);

// // //   return (
// // //     <div className="notifications-container">
// // //       <h2 className="notifications-title">Your Notifications</h2>

// // //       {notes.length === 0 ? (
// // //         <p>No notifications yet</p>
// // //       ) : (
// // //         notes.map((n, i) => (
// // //           <div key={i} className="notification-card">
// // //             <p>{n.message}</p>
// // //           </div>
// // //         ))
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // export default UserDashboard;

// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import "../styles/notifications.css";

// // function UserDashboard() {
// //   const [notes, setNotes] = useState([]);
// //   const user = JSON.parse(localStorage.getItem("user"));

// //   useEffect(() => {
// //     const fetchNotifications = async () => {
// //       try {
// //         const userId = localStorage.getItem("userId");

// //         console.log("USER ID:", userId); // debug

// //         const res = await axios.get(
// //           `http://localhost:5000/api/users/notifications/${userId}`
// //         );

// //         const markAsRead = async (index) => {
// //         await axios.put(
// //             `http://localhost:5000/api/users/notifications/read/${userId}/${index}`
// //         );

// //         window.location.reload();
// //         };

// //         console.log("NOTIFICATIONS:", res.data); // debug

// //         setNotes(res.data);

// //       } catch (err) {
// //         console.log("ERROR:", err);
// //       }
// //     };
    

// //     fetchNotifications();
// //   }, []);


// //     const filtered = notes.filter(n => 
// //     user.role === "user"
// //     ? n.type === "response" || n.type === "verification"
// //     : n.type === "hire" || n.type === "verification"
// //     );
// //     filtered.map((n, i) => (
// //     <div key={i}>{n.message}</div>
// // ));

    


// //   return (
// //     <div className="notifications-container">
// //       <h2 className="notifications-title">Your Notifications</h2>

// //       {notes.length === 0 ? (
// //         <p>No notifications yet</p>
// //       ) : (
// //         notes.map((n, i) => (
// //           <div key={i} className="notification-card">
// //             <p>{n.message}</p>
// //           </div>
// //         ))
// //       )}
// //     </div>
// //   );
// // }

// // export default UserDashboard;

// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../styles/notifications.css";

// function UserDashboard() {
//   const [notes, setNotes] = useState([]);

//   const userId = localStorage.getItem("userId");
//   const user = JSON.parse(localStorage.getItem("user"));

//   // ✅ FETCH NOTIFICATIONS
//   useEffect(() => {
//     if (!userId) return;

//     axios
//       .get(`http://localhost:5000/api/users/notifications/${userId}`)
//       .then((res) => {
//         console.log("NOTIFICATIONS:", res.data);
//         setNotes(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, [userId]);

//   // ✅ FILTER BASED ON ROLE
//   const filteredNotes = notes.filter((n) => {
//     if (!user) return false;

//     if (user.role === "user") {
//       return n.type === "response" || n.type === "verification";
//     } else {
//       return n.type === "hire" || n.type === "verification";
//     }
//   });

//   // ✅ MARK AS READ
//   const markAsRead = async (index) => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/users/notifications/read/${userId}/${index}`
//       );

//       // remove from UI instantly
//       setNotes((prev) => prev.filter((_, i) => i !== index));
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // ✅ DELETE ALL
//   const clearAll = async () => {
//     try {
//       await axios.delete(
//         `http://localhost:5000/api/users/notifications/clear/${userId}`
//       );

//       setNotes([]);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//     <div className="notifications-container">
//       <h2 className="notifications-title">Your Notifications</h2>

//       {/* ✅ CLEAR ALL BUTTON */}
//       {filteredNotes.length > 0 && (
//         <button onClick={clearAll} className="clear-btn">
//           Clear All
//         </button>
//       )}

//       {/* ✅ SHOW NOTIFICATIONS */}
//       {filteredNotes.length === 0 ? (
//         <p>No notifications yet</p>
//       ) : (
//         filteredNotes.map((n, i) => (
//           <div key={i} className="notification-card">
//             <p>{n.message}</p>

//             <button
//               className="read-btn"
//               onClick={() => markAsRead(i)}
//             >
//               ✔ Mark as read
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default UserDashboard;

import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/notifications.css";

function UserDashboard() {
  const [notes, setNotes] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:5000/api/users/notifications/${userId}`)
      .then((res) => {
        setNotes(res.data);
      })
      .catch((err) => console.log(err));
  }, [userId]);

  return (
    <div className="notifications-container">
      <h2>Your Notifications</h2>

      {notes.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notes.map((n, i) => (
          <div key={i} className="notification-card">
            {n.message}
          </div>
        ))
      )}
    </div>
  );
}

export default UserDashboard;