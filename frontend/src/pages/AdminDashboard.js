// import { useEffect, useState } from "react";
// import axios from "axios";

// function AdminDashboard() {
//   const [workers, setWorkers] = useState([]);

//   const token = localStorage.getItem("token");

//   const fetchWorkers = async () => {
//     const res = await axios.get("http://localhost:5000/api/admin/workers", {
//       headers: { authorization: token },
//     });
//     setWorkers(res.data);
//   };

//   const verify = async (id) => {
//     await axios.put(
//       `http://localhost:5000/api/admin/verify/${id}`,
//       {},
//       { headers: { authorization: token } }
//     );
//     fetchWorkers();
//   };

// //   useEffect(() => {
// //     fetchWorkers();
// //   }, []);
//     useEffect(() => {
//   fetchWorkers();
// }, [fetchWorkers]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Admin Dashboard</h2>

//       {workers.map((w) => (
//         <div key={w._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
//           <h3>{w.name}</h3>
//           <p>{w.email}</p>
//           <p>Status: {w.isVerified ? "✅ Verified" : "❌ Not Verified"}</p>

//           {!w.isVerified && (
//             <button onClick={() => verify(w._id)}>
//               Verify
//             </button>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "../styles/adminDashboard.css";

function AdminDashboard() {
  const [workers, setWorkers] = useState([]);
  const token = localStorage.getItem("token");

  // const fetchWorkers = useCallback(async () => {
  //   const res = await axios.get("http://localhost:5000/api/admin/workers", {
  //     headers: { authorization: token },
  //   });
  //   setWorkers(res.data);
  // }, [token]);

  const fetchUsers = useCallback(async () => {
  const res = await axios.get("http://localhost:5000/api/admin/all-users", {
    headers: { authorization: token },
  });
  setWorkers(res.data); // same state reuse
}, [token]);

  // const verify = async (id) => {
  //   await axios.put(
  //     `http://localhost:5000/api/admin/verify/${id}`,
  //     {},
  //     { headers: { authorization: token } }
  //   );
  //   // fetchWorkers();
  //   fetchUsers();
  // };

  const verify = async (id) => {
  try {
    // 1️⃣ Verify user
    await axios.put(
      `http://localhost:5000/api/admin/verify/${id}`,
      {},
      { headers: { authorization: token } }
    );

    // 2️⃣ CREATE NOTIFICATION 🔥
    await axios.post("http://localhost:5000/api/users/notify", {
      userId: id,
      message: "Your account has been verified by admin"
    });

    // 3️⃣ Refresh list
    fetchUsers();

  } catch (err) {
    console.log("VERIFY ERROR:", err.response?.data);
  }
};

  // useEffect(() => {
  //   fetchWorkers();
  // }, [fetchWorkers]);

  useEffect(() => {
  fetchUsers();
}, [fetchUsers]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Admin Dashboard</h2>

//       {workers.map((w) => (
//         <div key={w._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
//           <h3>{w.name}</h3>
//           <p>{w.email}</p>
//           <p>Status: {w.isVerified ? "✅ Verified" : "❌ Not Verified"}</p>

//           {!w.isVerified && (
//             <button onClick={() => verify(w._id)}>
//               Verify
//             </button>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// return (
//   <div className="admin-page">

//     <h2 className="title">Admin Dashboard</h2>

//     <div className="worker-grid">
//       {/* {workers.map((w) => (
//         <div key={w._id} className="worker-card">

//           <h3>{w.name}</h3>
//           <p>{w.email}</p>

//           <p className={w.isVerified ? "verified" : "not-verified"}>
//             {w.isVerified ? "✅ Verified" : "❌ Not Verified"}
//           </p>

//           {!w.isVerified && (
//             <button onClick={() => verify(w._id)}>
//               Verify
//             </button>
//           )} */}
//           <div className="admin-container">

//           {workers.map((w) => (
//   <div key={w._id} className="admin-card">

//     <h3>{w.name}</h3>
//     <p>{w.email}</p>
//     <p>Role: {w.role}</p>

//     <p>
//       Status: {w.isVerified ? "✅ Verified" : "❌ Not Verified"}
//     </p>

//     {!w.isVerified && (
//       <button onClick={() => verify(w._id)}>
//         Verify
//       </button>
//     )}

//   </div>
// ))}
//     </div>

      
//     </div>

//   </div>
// );

return (
  <>
    <h2>Admin Dashboard</h2>

    <div className="admin-container">
      {workers.map((w) => (
        <div key={w._id} className="admin-card">
          <h3>{w.name}</h3>
          <p>{w.email}</p>
          <p>Role: {w.role}</p>

          <p>
            Status: {w.isVerified ? "✅ Verified" : "❌ Not Verified"}
          </p>

          {!w.isVerified && (
            <button onClick={() => verify(w._id)}>
              Verify
            </button>
          )}
        </div>
      ))}
    </div>
  </>
);

}
export default AdminDashboard;