import mongoose from "mongoose";

const symptomAssessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    symptoms: {
      type: [String],
      required: [true, "At least one symptom is required"],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0 && arr.length <= 20,
        message: "Please select between 1 and 20 symptoms",
      },
    },
    duration: {
      type: String,
      required: [true, "Symptom duration is required"],
      enum: [
        "Less than 24 hours",
        "1-3 days",
        "4-7 days",
        "1-2 weeks",
        "More than 2 weeks",
      ],
    },
    severity: {
      type: String,
      required: [true, "Symptom severity is required"],
      enum: ["Mild", "Moderate", "Severe"],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1500, "Notes cannot exceed 1500 characters"],
      default: "",
    },
    guidance: {
      urgencyLevel: {
        type: String,
        enum: ["routine", "prompt-care", "urgent-emergency"],
        required: true,
      },
      urgencyLabel: { type: String, required: true },
      summary: { type: String, required: true },
      educationalContext: { type: [String], default: [] },
      selfCareConsiderations: { type: [String], default: [] },
      whenToSeekCare: { type: [String], default: [] },
      questionsForDoctor: { type: [String], default: [] },
      redFlagsDetected: { type: Boolean, default: false },
      disclaimer: { type: String, required: true },
      mode: { type: String, enum: ["live-ai", "educational-guide"], default: "educational-guide" },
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

symptomAssessmentSchema.index({ user: 1, createdAt: -1 });

const SymptomAssessment = mongoose.model("SymptomAssessment", symptomAssessmentSchema);
export default SymptomAssessment;
