import express from "express";
import { Register, Login, Logout } from "../controllers/user.js"; // ✅ BOTH NAMED

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.route("/logout").get(Logout);
export default router;
