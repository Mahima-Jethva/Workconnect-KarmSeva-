import { useState } from "react";
import axios from "axios";
import "../styles/register.css";

function WorkerRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    skills: "",
    price: "",
    experience: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        ...form,
        role: "worker",
        skills: form.skills.split(","),
      });

      alert("Worker Registered. Wait for admin verification.");
      window.location.href = "/login";
    } catch {
      alert("Error -- Incomplete or invalid details!! Please try again.");
    }
  };

  return (
    <div className="register-container">

      <div className="register-box">
        <h2>Worker Registration</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <input name="skills" placeholder="Skills (e.g plumber, electrician)" onChange={handleChange} />
        <input name="price" placeholder="Price per work" onChange={handleChange} />
        <input name="experience" placeholder="Experience (years)" onChange={handleChange} />

        <button onClick={register}>Register as Worker</button>
      </div>

    </div>
  );
}

export default WorkerRegister;