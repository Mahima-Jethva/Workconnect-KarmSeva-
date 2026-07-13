import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import LoginChoice from "./pages/LoginChoice";
import Register from "./pages/Register";
import WorkerRegister from "./pages/WorkerRegister";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Notifications from "./pages/Notifications";
import Workers from "./pages/Workers";
import UserDashboard from "./pages/UserDashboard";
import WorkerDashboard from "./pages/WorkerDashboard";
import "./App.css";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/choose-login" element={<LoginChoice />} />
        <Route path="/register" element={<Register />} />
        <Route path="/worker-register" element={<WorkerRegister />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        {/* <Route path="/admin" element={<AdminDashboard />} /> */}
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/workers" element={<Workers />} />
        <Route path="/worker-dashboard" element={<WorkerDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;