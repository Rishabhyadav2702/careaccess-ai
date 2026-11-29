import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [80, "Name cannot exceed 80 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    acceptedTermsAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    profile: {
      phone: { type: String, trim: true, maxlength: 25, default: "" },
      ageGroup: {
        type: String,
        enum: ["", "18-29", "30-44", "45-59", "60+", "Prefer not to say"],
        default: "",
      },
      preferredLanguage: { type: String, trim: true, maxlength: 40, default: "English" },
      accessibilityNeeds: {
        type: [String],
        default: [],
      },
      careNotes: { type: String, trim: true, maxlength: 400, default: "" },
      emergencyContact: {
        name: { type: String, trim: true, maxlength: 80, default: "" },
        relationship: { type: String, trim: true, maxlength: 50, default: "" },
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
