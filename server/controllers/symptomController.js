import SymptomAssessment from "../models/SymptomAssessment.js";
import {
  analyzeSymptomsEducational,
  SYMPTOM_CATALOG,
} from "../services/symptomService.js";

export function getSymptomCatalog(_req, res) {
  return res.status(200).json({
    success: true,
    catalog: SYMPTOM_CATALOG,
  });
}

export async function analyzeSymptoms(req, res, next) {
  try {
    const { symptoms, duration, severity, notes = "" } = req.body;
    const cleanedSymptoms = [...new Set(symptoms.map((s) => s.trim()).filter(Boolean))];

    const guidance = analyzeSymptomsEducational({
      symptoms: cleanedSymptoms,
      duration,
      severity,
      notes,
    });

    const assessment = await SymptomAssessment.create({
      user: req.user._id,
      symptoms: cleanedSymptoms,
      duration,
      severity,
      notes,
      guidance,
    });

    return res.status(201).json({
      success: true,
      message: "Symptom assessment saved.",
      assessment,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getSymptomHistory(req, res, next) {
  try {
    const assessments = await SymptomAssessment.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json({
      success: true,
      assessments,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getSymptomAssessmentById(req, res, next) {
  try {
    const assessment = await SymptomAssessment.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Symptom assessment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      assessment,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteSymptomAssessment(req, res, next) {
  try {
    const deleted = await SymptomAssessment.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Symptom assessment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Symptom assessment deleted.",
    });
  } catch (error) {
    return next(error);
  }
}
