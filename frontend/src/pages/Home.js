// // // import Navbar from "../components/Navbar";

// // // function Home() {
// // //   return (
// // //     <>
// // //     {/* <Navbar /> */}
// // //     <div style={{ padding: "20px" }}>
// // //       <h2>Welcome to WorkConnect</h2>
// // //       <p>Find trusted workers easily.</p>
// // //     </div>
// // //     </>
    
// // //   );
// // // }

// // function Home() {
// //   return (
// //     <div className="home">

// //       <div className="hero-box">
// //         <h1>Find Trusted Workers</h1>
// //         <p>Hire verified professionals for your needs</p>

// //         <div className="search-box">
// //           <input type="text" placeholder="Search services (e.g plumber)" />
// //           <button>Search</button>
// //         </div>
// //       </div>

// //     </div>
// //   );
// // }

// // export default Home;

// function Home() {
//   return (
//     <div>

//       {/* HERO SECTION */}
//       <div className="hero">
//         <h2>
//           Join WorkConnect to find steady jobs, build your reputation, and grow your income with verified clients.
//         </h2>

//         <button className="hero-btn">
//           Register as a Worker
//         </button>
//       </div>

//       {/* FOOTER */}
//       <div className="footer">
//         <div className="footer-col">
//           <h3>WorkConnect</h3>
//           <p>
//             Connecting verified professional workers with households across India safely and reliably.
//           </p>
//         </div>

//         <div className="footer-col">
//           <h4>Platform</h4>
//           <p>Home</p>
//           <p>About Us</p>
//           <p>Find Workers</p>
//         </div>

//         <div className="footer-col">
//           <h4>For Workers</h4>
//           <p>Register as Worker</p>
//           <p>Worker Login</p>
//         </div>

//         <div className="footer-col">
//           <h4>Contact</h4>
//           <p>support@workconnect.in</p>
//           <p>1800-123-4567</p>
//         </div>
//       </div>

//       <div className="copyright">
//         © 2026 WorkConnect India. All rights reserved.
//       </div>

//     </div>
//   );
// }

// export default Home;

// import Navbar from "../components/Navbar";
import "../styles/home.css";

function Home() {
  return (
    <>
      {/* <Navbar /> */}

      {/* 🔥 HERO SECTION */}
      <div className="hero">

        <p className="verified">✔ Verified Professionals</p>

        <h1>Find Trusted Professionals Near You</h1>

        <p>
          Connect with verified workers for all your home service needs
        </p>

        {/* SEARCH BAR */}
        <div className="search-box">
          <input type="text" placeholder="Search services (e.g. Plumber, Electrician)" />
          <button>Search</button>
        </div>

      </div>

      {/* 🔥 TOP SERVICES */}
{/* <div className="services">

  <h2>Top Services</h2>

  <div className="service-cards">

    <div className="card" onClick={() => window.location.href="/login"}>
      <h3>Plumber</h3>
      <p>Fix leaks, pipes and fittings</p>
    </div>

    <div className="card" onClick={() => window.location.href="/login"}>
      <h3>Electrician</h3>
      <p>Repair wiring and electrical issues</p>
    </div>

    <div className="card" onClick={() => window.location.href="/login"}>
      <h3>Carpenter</h3>
      <p>Furniture and woodwork services</p>
    </div>

    <div className="card" onClick={() => window.location.href="/login"}>
      <h3>Cleaner</h3>
      <p>Home and office cleaning</p>
    </div>

  </div>

</div> */}

      {/* <div className="services">

  <h2>Top Services</h2>

  <div className="service-cards">

    {[
      "Plumber",
      "Electrician",
      "Carpenter",
      "Cleaner",
      "Painter",
      "Mechanic",
      "Gardener",
      "AC Technician"
    ].map((service, index) => (
      <div 
        key={index} 
        className="card"
        onClick={() => window.location.href="/choose-login"}
      >
        <h3>{service}</h3>
        <p>Professional {service.toLowerCase()} services</p>
      </div>
    ))}

  </div>

</div> */}

      <div className="services">
    <div className="services-container">
  <h2>Top Services</h2>

  <div className="service-cards">

    {[
      { name: "Plumber", icon: "🔧" },
      { name: "Electrician", icon: "⚡" },
      { name: "Carpenter", icon: "🪵" },
      { name: "Cleaner", icon: "🧹" },
      { name: "Painter", icon: "🎨" },
      { name: "Mechanic", icon: "🚗" },
      { name: "Gardener", icon: "🌿" },
      { name: "AC Technician", icon: "❄️" }
    ].map((service, index) => (
      <div 
        key={index} 
        className="card"
        onClick={() => window.location.href="/choose-login"}
      >
        <div className="icon">{service.icon}</div>
        <h3>{service.name}</h3>
        <p>Verified {service.name.toLowerCase()} services</p>
      </div>
    ))}

  </div>

</div>
</div>

      {/* 🔥 SECOND SECTION (GREEN CTA) */}
      {/* <div className="cta-section">
        <h2>
          Join WorkConnect to find steady jobs, build your reputation,
          and grow your income with verified clients.
        </h2>

        {/* <button>Register as a Worker</button> */}
        {/* <button onClick={() => window.location.href="/register-worker"}>
        Register as a Worker
      </button>
      </div> */}
      <div className="cta-section">

        <h2>
          Join KarmSeva to grow your business and connect with verified customers across your city.
        </h2>

        <p style={{ marginTop: "10px", marginBottom: "20px" }}>
          Get more jobs, build trust, and increase your income easily.
        </p>

        <button onClick={() => window.location.href="/worker-register"}>
          Register as a Worker
        </button>

      </div>

      {/* 🔥 FOOTER */}
      <footer className="footer">

        <div className="footer-col">
          <h3>KarmSeva</h3>
          <p>
            Connecting verified professionals with households across India safely and reliably.
          </p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <p>Home</p>
          <p>About Us</p>
          <p>Find Workers</p>
        </div>

        <div className="footer-col">
          <h4>For Workers</h4>
          <p>Register as Worker</p>
          <p>Worker Login</p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>support@karmseva.in</p>
          <p>1800-123-4567</p>
        </div>

      </footer>

      <div className="footer-bottom">
        © 2026 KarmSeva India. All rights reserved.
      </div>

    </>
  );
}

export default Home;