import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";

const client = new OAuth2Client();

export async function googleLogin(req, res) {
  const { credential, role, organizationName } = req.body ?? {};

  let profile;
  try {
    // Google checks the token is genuine and was made for our app
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    profile = ticket.getPayload();
  } catch {
    return res.status(401).json({ message: "Google sign-in failed" });
  }
  if (!profile.email_verified)
    return res.status(401).json({ message: "Google email is not verified" });

  const email = profile.email.toLowerCase();
  let user = await User.findOne({ email });

  if (!user) {
    const safeRole = role === "organizer" ? "organizer" : "participant";
    user = await User.create({
      name: profile.name || email.split("@")[0],
      email,
      googleId: profile.sub,
      emailVerified: true,
      role: safeRole,
      organizationName:
        safeRole === "organizer" ? String(organizationName ?? "") : undefined,
    });
    sendEmail(
      email,
      "Welcome to EventFlow",
      `Hi ${user.name},\n\nWelcome to EventFlow!`,
    ).catch((err) => console.error("Welcome email failed:", err.message));
  } else if (!user.emailVerified) {
    // someone else could have signed up with this email first, so drop that old password
    user.password = undefined;
    user.googleId = profile.sub;
    user.emailVerified = true;
    await user.save();
  }

  if (!user.isActive)
    return res.status(403).json({ message: "Your account has been disabled" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  res.json({
    token,
    user: { id: user._id, name: user.name, email, role: user.role },
  });
}
