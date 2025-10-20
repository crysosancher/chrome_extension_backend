import express from "express";
import { sendOtp, verifyOtp } from "../controllers/authController.js";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// Hello world route
router.get("/hello", (req, res) => {
  res.json({ message: "Hello, world!" });
});

// Simple DB ping route - uses a light query against the `users` table to verify DB connectivity
router.get("/ping", async (req, res) => {
  try {
    // Use HEAD request with count to avoid returning rows when possible
    const { data, error, count } = await supabase
      .from("users")
      .select("id", { head: true, count: "exact" });

    if (error) {
      return res
        .status(500)
        .json({
          status: "error",
          message: "DB ping failed",
          details: error.message,
        });
    }

    return res.json({
      status: "ok",
      message: "DB reachable",
      users_count: count ?? null,
    });
  } catch (err) {
    return res
      .status(500)
      .json({
        status: "error",
        message: "Unexpected error during DB ping",
        details: err.message,
      });
  }
});

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

export default router;
