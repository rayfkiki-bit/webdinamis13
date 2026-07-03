import { Router } from "express";
import {
  register,
  login,
  profile,
} from "../controllers/auth.controller";

import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", verifyToken, profile);


router.post("/logout", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout berhasil. Silakan hapus token di frontend.",
  });
});

export default router;