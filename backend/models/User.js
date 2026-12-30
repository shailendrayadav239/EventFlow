import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: String, // Google users don't have one
    googleId: String,
    emailVerified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ["participant", "organizer", "admin"],
      default: "participant",
    },
    organizationName: { type: String, trim: true },
    // lets the admin block someone without deleting their history
    isActive: { type: Boolean, default: true },
    resetCodeHash: String,
    resetCodeExpires: Date,
    resetAttempts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
