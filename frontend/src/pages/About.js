// // function About() {
// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>About Us</h2>
// //       <p>This platform connects users with verified workers.</p>
// //     </div>
// //   );
// // }

// // export default About;

// // import Navbar from "../components/Navbar";
// import "../styles/about.css";

// function About() {
//   return (
//     <>
//       {/* <Navbar /> */}

//       {/* HERO */}
//       <div className="about-hero">
//         <h1>About WorkConnect</h1>
//         <p>
//           Connecting trusted professionals with households for reliable and safe services.
//         </p>
//       </div>

//       {/* CONTENT */}
//       <div className="about-content">

//         <div className="about-box">
//           <h2>Our Mission</h2>
//           <p>
//             Our mission is to make it easy for users to find verified workers 
//             while helping skilled professionals get consistent work opportunities.
//           </p>
//         </div>

//         <div className="about-box">
//           <h2>Why Choose Us?</h2>
//           <ul>
//             <li>✔ Verified Workers</li>
//             <li>✔ Safe & Secure Hiring</li>
//             <li>✔ Easy Communication</li>
//             <li>✔ Affordable Services</li>
//           </ul>
//         </div>

//         <div className="about-box">
//           <h2>Our Vision</h2>
//           <p>
//             To build a trusted platform where every household can easily 
//             access skilled professionals anytime.
//           </p>
//         </div>

//       </div>

//     </>
//   );
// }

// export default About;

// import Navbar from "../components/Navbar";
import "../styles/about.css";

function About() {
  return (
    <>
      {/* <Navbar /> */}

      {/* HERO */}
      <div className="about-hero">
        <div className="about-hero-content">

          <h1>About KarmSeva</h1>

          <p>
            KarmSeva is a trusted platform designed to connect skilled professionals 
            with households in need of reliable services. Whether it's plumbing, electrical 
            work, cleaning, or repairs — we ensure quality, safety, and trust.
          </p>

        </div>

        </div>
        {/* <h1>About Karmseva</h1>
        <p>
          We connect trusted workers with users for safe and reliable services.
        </p>
      </div> */}

      {/* OUR MISSION */}
      <div className="mission">
        <h2>Our Mission</h2>

        <div className="mission-cards">

          <div className="mission-card">
            <h3>✔ Verified Workers</h3>
            <p>All workers go through strict verification.</p>
          </div>

          <div className="mission-card">
            <h3>✔ Easy Hiring</h3>
            <p>Hire workers quickly without hassle.</p>
          </div>

          <div className="mission-card">
            <h3>✔ Secure Platform</h3>
            <p>Your data and bookings are safe.</p>
          </div>

          <div className="mission-card">
            <h3>✔ Trusted Services</h3>
            <p>Reliable professionals for every need.</p>
          </div>

        </div>
      </div>

      {/* VERIFICATION STEPS */}
      <div className="verification">
        <h2>How Verification Works</h2>

        <div className="steps">

          <div className="step">
            <h3>1</h3>
            <p>Worker submits profile with skills & details</p>
          </div>

          <div className="step">
            <h3>2</h3>
            <p>Admin reviews identity and experience</p>
          </div>

          <div className="step">
            <h3>3</h3>
            <p>Verified badge is assigned</p>
          </div>

          <div className="step">
            <h3>4</h3>
            <p>Users hire safely with confidence</p>
          </div>

        </div>
      </div>

      {/* PRIVACY */}
      <div className="privacy">
        <h2>Privacy & Safety</h2>
        <p>
          We ensure your personal information is protected and only verified 
          professionals are allowed on the platform for safe hiring experience.
          Your safety is our top priority. We ensure all workers are verified and 
          maintain strict data privacy policies so your personal information is 
          always secure.
        </p>

        <p>
        From secure logins to verified hiring, we focus on creating a safe 
        environment for both users and workers.
      </p>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 KarmSeva. All rights reserved.</p>
      </footer>

    </>
    
  );
  
}

export default About;