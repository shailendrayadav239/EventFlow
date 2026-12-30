import crypto from "node:crypto";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";

const hashCode = (code) =>
  crypto.createHash("sha256").update(code).digest("hex");

export async function forgotPassword(req, res) {
  const { email } = req.body ?? {};
  if (typeof email !== "string")
    return res.status(400).json({ message: "Email is required" });

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  // one email per minute, so nobody's inbox gets flooded
  const recentlySent = user?.resetCodeExpires > Date.now() + 9 * 60 * 1000;

  if (user && !recentlySent) {
    const code = String(crypto.randomInt(100000, 1000000));
    user.resetCodeHash = hashCode(code);
    user.resetCodeExpires = Date.now() + 10 * 60 * 1000;
    user.resetAttempts = 0;
    await user.save();

    try {
      await sendEmail(
        user.email,
        "Your EventFlow password code",
        `Your code is ${code}. It expires in 10 minutes.`,
      );
    } catch (err) {
      console.error("Code email failed:", err.message);
    }
  }

  // same answer either way, so strangers can't check who has an account
  res.json({ message: "If that email is registered, a code has been sent" });
}

async function findByCode(email, code) {
  if (typeof email !== "string" || typeof code !== "string") return null;

  // count the try first, so nobody can keep guessing
  const user = await User.findOneAndUpdate(
    {
      email: email.trim().toLowerCase(),
      resetCodeExpires: { $gt: Date.now() },
      resetAttempts: { $lt: 6 },
    },
    { $inc: { resetAttempts: 1 } },
  );
  return user && user.resetCodeHash === hashCode(code.trim()) ? user : null;
}

export async function verifyCode(req, res) {
  const { email, code } = req.body ?? {};
  if (!(await findByCode(email, code)))
    return res.status(400).json({ message: "Wrong or expired code" });
  res.json({ message: "Code is correct" });
}

export async function resetPassword(req, res) {
  const { email, code, password } = req.body ?? {};
  if (typeof password !== "string" || password.length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }

  // checking again, or anyone could skip straight to this step
  const user = await findByCode(email, code);
  if (!user) return res.status(400).json({ message: "Wrong or expired code" });

  await User.updateOne(
    { _id: user._id },
    {
      password: await bcrypt.hash(password, 10),
      emailVerified: true, // the code proved they own the inbox
      $unset: { resetCodeHash: 1, resetCodeExpires: 1, resetAttempts: 1 },
    },
  );
  res.json({ message: "Password changed" });
}
