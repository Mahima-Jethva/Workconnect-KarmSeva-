const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/db");
const hireRoutes = require("./routes/hireRoutes");
const userRoutes = require("./routes/userRoutes");
const workerRoutes = require("./routes/workerRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/workconnect")
  .then(() => console.log("MongoDB connected"));
    // .catch(err => console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/hire", hireRoutes);
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/workers", require("./routes/workerRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/connection", require("./routes/connectionRoutes"));


app.listen(5000, () => console.log("Server running on 5000"));