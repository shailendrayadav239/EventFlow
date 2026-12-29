import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import {
  forgotPassword,
  verifyCode,
  resetPassword,
} from "../controllers/passwordController.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/verify-code", verifyCode);
router.post("/reset-password", resetPassword);

export default router;
