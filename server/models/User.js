const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    username: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: function () { return !this.password; } },
    password: { type: String },
    role: { type: String, enum: ["student", "teacher"], default: "student" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", UserSchema);
