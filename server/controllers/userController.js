import User from "../models/User.js";
import HealthRecord from "../models/HealthRecord.js";
import SymptomAssessment from "../models/SymptomAssessment.js";
import ChatMessage from "../models/ChatMessage.js";

export async function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user.toJSON(),
  });
}

export async function updateProfile(req, res, next) {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    if (typeof req.body.name === "string" && req.body.name.trim()) {
      user.name = req.body.name.trim();
    }

    if (req.body.profile && typeof req.body.profile === "object") {
      const incoming = req.body.profile;
      user.profile = {
        phone: incoming.phone ?? user.profile?.phone ?? "",
        ageGroup: incoming.ageGroup ?? user.profile?.ageGroup ?? "",
        preferredLanguage:
          incoming.preferredLanguage ?? user.profile?.preferredLanguage ?? "English",
        accessibilityNeeds: Array.isArray(incoming.accessibilityNeeds)
          ? incoming.accessibilityNeeds.map((v) => String(v).trim()).filter(Boolean).slice(0, 10)
          : user.profile?.accessibilityNeeds ?? [],
        careNotes: incoming.careNotes ?? user.profile?.careNotes ?? "",
        emergencyContact: {
          name:
            incoming.emergencyContact?.name ??
            user.profile?.emergencyContact?.name ??
            "",
          relationship:
            incoming.emergencyContact?.relationship ??
            user.profile?.emergencyContact?.relationship ??
            "",
        },
      };
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: user.toJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (error) {
    return next(error);
  }
}

export async function getDashboardSummary(req, res, next) {
  try {
    const userId = req.user._id;
    const [recentRecords, recentAssessments, recordCount, assessmentCount, messageCount] =
      await Promise.all([
        HealthRecord.find({ user: userId }).sort({ recordedDate: -1, createdAt: -1 }).limit(3),
        SymptomAssessment.find({ user: userId }).sort({ createdAt: -1 }).limit(3),
        HealthRecord.countDocuments({ user: userId }),
        SymptomAssessment.countDocuments({ user: userId }),
        ChatMessage.countDocuments({ user: userId, role: "user" }),
      ]);

    return res.status(200).json({
      success: true,
      summary: {
        counts: {
          healthRecords: recordCount,
          symptomAssessments: assessmentCount,
          assistantQuestions: messageCount,
        },
        recentRecords,
        recentAssessments,
      },
    });
  } catch (error) {
    return next(error);
  }
}
