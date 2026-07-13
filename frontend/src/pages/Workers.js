// // {/* <button onClick={() => sendRequest(worker._id)}>
// //   Hire
// // </button> */}

// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function Workers() {
// //   const [workers, setWorkers] = useState([]);

// //   useEffect(() => {
// //     axios.get("http://localhost:5000/api/workers/all")
// //       .then(res => {
// //         setWorkers(res.data);
// //       })
// //       .catch(err => {
// //         console.log(err);
// //       });
// //   }, []);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Available Workers</h2>

// //       {workers.map((worker) => (
// //         <div key={worker._id} style={{
// //           border: "1px solid gray",
// //           margin: "10px",
// //           padding: "10px"
// //         }}>
// //           <h3>{worker.name}</h3>
// //           <p>Skills: {worker.skills.join(", ")}</p>
// //           <p>Price: ₹{worker.price}</p>

// //           <button>Hire</button>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // export default Workers;

// import { useEffect, useState } from "react";
// import axios from "axios";

// function Workers() {
//   const [workers, setWorkers] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/workers/all")
//       .then(res => {
//         setWorkers(res.data);
//       })
//       .catch(err => {
//         console.log(err);
//       });
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Available Workers</h2>

//       {workers.map((worker) => (
//         <div key={worker._id} style={{
//           border: "1px solid gray",
//           margin: "10px",
//           padding: "10px"
//         }}>
//           <h3>{worker.name}</h3>
//           <p>Skills: {worker.skills?.join(", ")}</p>
//           <p>Price: ₹{worker.price}</p>

//           <button>Hire</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Workers;

import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/workers.css";

function Workers() {
  const [workers, setWorkers] = useState([]);

  // const token = localStorage.getItem("token");

  // fetch workers
  useEffect(() => {
    axios.get("http://localhost:5000/api/workers/all")
      .then(res =>
        {
          console.log("Workers:", res.data); 
          setWorkers(res.data)
        } )
      .catch(err => console.log(err));
  }, []);

  // hire function
  // const hireWorker = async (workerId) => {
  //   try {
  //     // const userId = localStorage.getItem("userId"); // logged-in user
  //     await axios.post(
  //       "http://localhost:5000/api/connections/send",
  //       { workerId },
  //       { headers: { authorization: token } }
  //     );

  //     alert("Request Sent!");
  //   } catch (err) {
  //     console.log(err);
  //     alert("Error sending request");
  //   }
  // };

//   const hireWorker = async (workerId) => {
//   try {
//     const userId = localStorage.getItem("userId"); // logged-in user

//     await axios.post("http://localhost:5000/api/hire/hire", {
//       userId,
//       workerId
//     });

//     alert("Hire request sent!");

//   } catch (err) {
//     console.log(err);
//     alert("Error sending request");
//   }
// };

//   const hireWorker = async (workerId) => {
//   try {
//     const userId = localStorage.getItem("userId");
//     // console.log("Worker ID:", workerId); 

//     console.log("Sending:", userId, workerId); // DEBUG

//     // await axios.post("http://localhost:5000/api/hire", {
//     //   userId,
//     //   workerId
//     await axios.post("http://localhost:5000/api/hire/hire", {
//       userId: localStorage.getItem("userId"),
//       workerId: workerId
//     });

//     alert("Hire request sent");

//   } catch (err) {
//     console.log(err);
//     alert("Error");
//   }
// };

// const hireWorker = async (workerId) => {
//   const userId = localStorage.getItem("userId");

//   // console.log("USER ID:", userId);
//   console.log("USER ID:", localStorage.getItem("userId"));
//   console.log("WORKER ID:", workerId);

//   if (!workerId || !userId) {
//     alert("Missing IDs");
//     return;
//   }

//   try {
//     // await axios.post("http://localhost:5000/api/hire/hire", {
//     //   userId,
//     //   workerId
//     await axios.post("http://localhost:5000/api/hire/hire", {
//   userId: localStorage.getItem("userId"),
//   workerId: workerId
//     });

//     alert("Hire request sent");

//   } catch (err) {
//     console.log(err);
//     alert("Error");
//   }
// };


const hireWorker = async (workerId) => {
  try {
    const userId = localStorage.getItem("userId");

    if (!userId || !workerId) {
      alert("Missing user or worker ID");
      console.log("ERROR:", userId, workerId);
      return;
    }

    await axios.post("http://localhost:5000/api/hire/hire", {
      userId,
      workerId
    });

    alert("Hire request sent");

  } catch (err) {
    console.log(err);
    alert("Error");
  }
};

  return (
    <div className="workers-container">

      <h2>Available Workers</h2>

      <div className="workers-grid">
        {workers.map((w) => (
          <div key={w._id} className="worker-card">

            <h3>{w.name}</h3>
            <p>{w.email}</p>
            <p>Skills: {w.skills?.join(", ")}</p>
            <p>Price: ₹{w.price}</p>

            <button onClick={() => hireWorker(w._id)}>
              Hire
            </button>
            <br/>
            
          </div>
        ))}
      </div>

    </div>
  );
}

export default Workers;