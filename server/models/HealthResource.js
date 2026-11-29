import mongoose from "mongoose";

const healthResourceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Preventive Care",
        "Wellness & Sleep",
        "Nutrition & Hydration",
        "Mental Health",
        "Accessibility & Care Navigation",
      ],
    },
    summary: {
      type: String,
      required: true,
    },
    readTime: {
      type: String,
      required: true,
    },
    content: {
      type: [String],
      required: true,
    },
    keyTakeaways: {
      type: [String],
      default: [],
    },
    sourceNote: {
      type: String,
      required: true,
    },
    reviewedDate: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

const HealthResource = mongoose.model("HealthResource", healthResourceSchema);
export default HealthResource;
