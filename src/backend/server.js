import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";



import http from "http";
import { Server } from "socket.io";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", profileRoutes);

/* 🔵 SOCKET.IO SETUP */
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // Vite frontend
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
});

/* 🔁 REPLACEMENT FOR app.listen */
server.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
