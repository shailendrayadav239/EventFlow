import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // lowercase so Ram@x.com and ram@x.com can't become two accounts
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["participant", "organizer", "admin"],
      default: "participant",
    },
    organizationName: { type: String, trim: true },
    // lets the admin block someone without deleting their history
    isActive: { type: Boolean, default: true },
    // only a scrambled copy of the code is kept, like a password
    resetCodeHash: String,
    resetCodeExpires: Date,
    resetAttempts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
