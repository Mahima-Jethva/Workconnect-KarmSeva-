import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/workerDashboard.css";

function WorkerDashboard() {

  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const workerId = localStorage.getItem("userId");
      // const user = JSON.parse(localStorage.getItem("userId"));
      // const workerId = user?.id;
      console.log("Worker ID:", workerId);

      const res = await axios.get(
        `http://localhost:5000/api/hire/${workerId}`
      );

      console.log("Requests:", res.data);

      setRequests(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const handleAccept = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/hire/accept/${id}`);
    alert("Accepted");
    fetchRequests(); // refresh
  } catch (err) {
    console.log(err);
  }
};

const handleReject = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/hire/reject/${id}`);
    alert("Rejected");
    fetchRequests();
  } catch (err) {
    console.log(err);
  }
};
  // return (
  //   <div style={{ padding: "30px" }}>
  //     <h2>Worker Dashboard</h2>

  //     <h3>Hire Requests</h3>

  //     {requests.length === 0 ? (
  //       <p>No requests yet</p>
  //     ) : (
  //       requests.map((req) => (
  // <div key={req._id} style={{
  //   border: "1px solid #ccc",
  //   padding: "15px",
  //   marginBottom: "10px",
  //   borderRadius: "8px"
  // }}>

  //   <p><b>{req.userId?.name || "Unknown User"}</b> wants to hire you</p>
  //   <p>{req.userId?.email || "No email"}</p>

  //   <p>Status: {req.status}</p>

  //   {req.status === "pending" && (
  //     <>
  //       <button onClick={() => handleAccept(req._id)}>
  //         Accept
  //       </button>

  //       <button onClick={() => handleReject(req._id)} style={{ marginLeft: "10px" }}>
  //         Reject
  //       </button>
  //     </>
  //   )}

  // </div>

  //       ))
  //     )}
  //   </div>
  // );

  return (
  <div className="worker-container">

    <h2 className="worker-title">Worker Dashboard</h2>
    <p className="worker-subtitle">Manage your hire requests</p>

    {requests.length === 0 ? (
      <p>No requests yet</p>
    ) : (
      <div className="request-grid">
        {requests.map((req) => (
          <div key={req._id} className="request-card">

            <p><b>{req.userId?.name || "Unknown User"}</b></p>
            <p>{req.userId?.email || "No email"}</p>

            <p className={`status ${req.status}`}>
              {req.status}
            </p>

            {req.status === "pending" && (
              <div className="btn-group">
                <button
                  className="accept-btn"
                  onClick={() => handleAccept(req._id)}
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={() => handleReject(req._id)}
                >
                  Reject
                </button>
                <br/>
                {/* <button onClick={() => window.location.href = "/profile"}>
                  My Profile
                </button> */}
              </div>
            )}

          </div>
        ))}
      </div>
    )}
  </div>
);
}

export default WorkerDashboard;