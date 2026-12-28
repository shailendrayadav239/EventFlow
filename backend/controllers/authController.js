import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// one place to pick what's safe to send back, so the password hash never leaks
const safeUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
});

export async function register(req, res) {
  const { name, email, password, role, organizationName } = req.body ?? {};

  // checking the type too, so nobody can sneak an object into our database query
  if ([name, email, password].some((v) => typeof v !== "string" || !v.trim())) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }
  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }

  const cleanEmail = email.trim().toLowerCase();
  if (await User.findOne({ email: cleanEmail })) {
    return res.status(409).json({ message: "Email is already registered" });
  }

  // never trust the role from outside, or anyone could make themselves admin
  const safeRole = role === "organizer" ? "organizer" : "participant";

  const user = await User.create({
    name,
    email: cleanEmail,
    password: await bcrypt.hash(password, 10),
    role: safeRole,
    organizationName:
      safeRole === "organizer" && typeof organizationName === "string"
        ? organizationName
        : undefined,
  });

  res.status(201).json(safeUser(user));
}

export async function login(req, res) {
  const { email, password, remember } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });

  // same message for both mistakes, so strangers can't find out which emails exist
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Email or password is incorrect" });
  }
  if (!user.isActive) {
    return res.status(403).json({ message: "Your account has been disabled" });
  }

  // "Keep me logged in" just means the token lasts longer
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: remember ? "30d" : "1d",
    },
  );

  res.json({ token, user: safeUser(user) });
}
