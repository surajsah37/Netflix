import express from "express";
import dotenv from "dotenv";
import databaseConnection from "./utils/database.js";
import cookieParser from "cookie-parser";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

dotenv.config();

const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// ✅ FIXED CORS (VERY IMPORTANT)
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Routes
app.use("/api/v1/user", userRoute);

// Database connection
databaseConnection();

// Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server listening at port ${PORT}`);
});
