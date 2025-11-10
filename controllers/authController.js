import {
  findUserByEmail,
  createUser,
  updateUserOtp,
  incrementOtpAttempts,
  markUserVerified,
} from "../models/userModel.js";
import { sendOtpEmail } from "../services/mailService.js";
import { generateToken } from "../config/jwt.js";

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const ip = req.ip || req.headers["x-forwarded-for"] || req.connection.remoteAddress;

    if (!email) return res.status(400).json({ message: "Email is required" });

    let user = await findUserByEmail(email);

    if (user) {
      const now = new Date();
      const lastRequest = user.last_otp_request ? new Date(user.last_otp_request) : null;

      if (lastRequest && (now - lastRequest) / 1000 < 20) {
        return res.status(429).json({ message: "Please wait before requesting a new OTP" });
      }
    } else {
      user = await createUser(email);
    }


    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 10 * 60 * 1000);


    await updateUserOtp(email, otp, expiry, ip);


    await sendOtpEmail(email, otp);
    res.json({ ok: true, success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    console.log(email, otp);
    if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });


    if (user.otp_attempts >= 5)
      return res.status(429).json({ message: "Too many failed attempts, request new OTP" });

    if (!user.otp || user.otp !== otp)
    {
      await incrementOtpAttempts(email);
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (new Date(user.otp_expiry) < new Date())
      return res.status(400).json({ message: "OTP expired" });


    await markUserVerified(email);


    const token = generateToken({ id: user.id, email: user.email });

    res.json({ message: "OTP verified, user is now verified", token });
  } catch (err) {
    console.error(err.message);
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
