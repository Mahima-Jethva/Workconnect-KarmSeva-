// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import "../styles/notifications.css";

// // function Notifications() {
// //   const [data, setData] = useState([]);
// //   const [notes, setNotes] = useState([]);
// //   const token = localStorage.getItem("token");

// //   useEffect(() => {
// //      const userId = localStorage.getItem("userId");
// //     axios.get("http://localhost:5000/api/user/${userId}/notifications", {}
// //   //     headers: { authorization: token }
// //   //   })
// //   //   .then(res => setNotes(res.data));
// //   // }, [token]);
// //       .then(res => setData(res.data))
// //       .catch(err => console.log(err)));
// //   }, []);

// //   // return (
// //   //   <div style={{ padding: "20px" }}>
// //   //     <h2>Notifications</h2>

// //   //     {notes.map((n, i) => (
// //   //       <div key={i} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
// //   //         <p>{n.message}</p>
// //   //       </div>
// //   //     ))}
// //   //   </div>
// //   // );
// //   return (
// //   <div className="notifications-container">
// //     <h2 className="notifications-title">Notifications</h2>

// //     {notes.length === 0 ? (
// //       <p>No notifications yet</p>
// //     ) : (
// //       notes.map((n, i) => (
// //         <div key={i} className="notification-card">
// //           <p>{n.message}</p>
// //         </div>
// //       ))
// //     )}
// //   </div>
// // );
// // }

// // export default Notifications;

// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../styles/notifications.css";

// function Notifications() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     const userId = localStorage.getItem("userId");

//     if (!userId) {
//       console.log("No userId found");
//       return;
//     }

//     axios
//       .get(`http://localhost:5000/api/users/${userId}/notifications`)
//       .then((res) => {
//         setData(res.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   return (
//     <div className="notifications-container">
//       <h2 className="notifications-title">Notifications</h2>

//       {data.length === 0 ? (
//         <p>No notifications</p>
//       ) : (
//         data.map((item, index) => (
//           <div key={index} className="notification-card">
//             <p>{item.message}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Notifications;
import { useEffect, useState } from "react";
import axios from "axios";

function Notifications() {
  const [notes, setNotes] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/users/notifications/${userId}`)
      .then((res) => setNotes(res.data))
      .catch((err) => console.log(err));
  }, [userId]);

  if (!userId) {
  console.log("USER ID MISSING ❌");
  return;
}

  // const markAsRead = async (id) => {
  //   await axios.put(`http://localhost:5000/api/users/notifications/read/${id}`);
  //   setNotes(notes.map(n => n._id === id ? { ...n, read: true } : n));
  // };
//   const markAsRead = async (index) => {
//   await axios.put(
//     `http://localhost:5000/api/users/notifications/read/${userId}/${index}`
//   );

//   // remove from UI
//   setNotes(notes.filter((_, i) => i !== index));
// };
const markAsRead = async (index) => {
  await axios.put(
    `http://localhost:5000/api/users/notifications/read/${userId}/${index}`
  );

  // update UI only (DON’T REMOVE)
  const updated = [...notes];
  updated[index].read = true;
  setNotes(updated);
};

  // const deleteNote = async (id) => {
  //   await axios.delete(`http://localhost:5000/api/users/notifications/${id}`);
  //   setNotes(notes.filter(n => n._id !== id));
  // };
  // const deleteAll= async () => {
  // await axios.delete(
  //   `http://localhost:5000/api/users/notifications/clear/${userId}`
  // );
//   const deleteOne = async (index) => {
//   await axios.delete(
//     `http://localhost:5000/api/users/notifications/${userId}/${index}`
//   );

//   setNotes(notes.filter((_, i) => i !== index));
// };
// const deleteOne = async (index) => {
//   await axios.delete(
//     `http://localhost:5000/api/users/notifications/${userId}/${index}`
//   );

//   setNotes(notes.filter((_, i) => i !== index));
// };
const deleteOne = async (index) => {
  console.log("DELETE INDEX:", index); // 🔥 ADD THIS

  await axios.delete(
    `http://localhost:5000/api/users/notifications/${userId}/${index}`
  );

  setNotes(notes.filter((_, i) => i !== index));
};

//   setNotes([]);
// };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notifications</h2>

      {notes.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notes.map((n, index) => (
          <div key={n._id} style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}>
            <p>{n.message}</p>

            {!n.read && (
              <button onClick={() => markAsRead(index)}>
                Mark as Read
              </button>
            )}

            <button
              onClick={() => deleteOne(index)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;