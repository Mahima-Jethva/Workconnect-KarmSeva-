// import "../styles/loginChoice.css";
// import { useNavigate } from "react-router-dom";

// function LoginChoice() {
//   const navigate = useNavigate();

//   return (
//     <div className="choice-container">

//       <h2>Welcome to WorkConnect</h2>
//       <p>Choose your account type to continue</p>

//       <div className="choice-cards">

//         <div className="card">
//           <h3>Looking for Services</h3>
//           <p>Find verified professionals for your needs</p>

//           <button onClick={() => navigate("/login")}>
//             User Login
//           </button>

//           {/* <p className="link">New here? Create account</p>
//         </div> */}
//         <p className="link" onClick={() => navigate("/register")}>
//         New here? Create account
//         </p>

//         <div className="card">
//           <h3>I am a Professional</h3>
//           <p>Offer your services and get clients</p>

//           <button onClick={() => navigate("/login")}>
//             Worker Login
//           </button>

//           {/* <p className="link">Register as worker</p> */}
//           <p className="link" onClick={() => navigate("/register")}>
//             Register as worker
//             </p>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default LoginChoice;

import "../styles/loginChoice.css";
import { useNavigate } from "react-router-dom";

function LoginChoice() {
  const navigate = useNavigate();

  return (
    <div className="choice-container">

      <h2>Welcome to KarmSeva</h2>
      <p>Choose your account type to continue</p>

      <div className="choice-cards">

        {/* USER CARD */}
        <div className="card">
          <h3>Looking for Services</h3>
          <p>Find verified professionals for your needs</p>

          <button onClick={() => navigate("/login")}>
            User Login
          </button>

          <p className="link" onClick={() => navigate("/register")}>
            New here? Create account
          </p>
        </div>

        {/* WORKER CARD */}
        <div className="card">
          <h3>I am a Professional</h3>
          <p>Offer your services and get clients</p>

          <button onClick={() => navigate("/login")}>
            Worker Login
          </button>

          <p className="link" onClick={() => navigate("/worker-register")}>
            Register as worker
            </p>
        </div>

      </div>

    </div>
  );
}

export default LoginChoice;