import HealthRecord from "../models/HealthRecord.js";

function sanitizeStringArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((item) => String(item).trim()).filter(Boolean).slice(0, 30);
}

export async function getHealthRecords(req, res, next) {
  try {
    const filter = { user: req.user._id };
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    const records = await HealthRecord.find(filter).sort({
      recordedDate: -1,
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      records,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createHealthRecord(req, res, next) {
  try {
    const {
      title,
      category = "Note",
      allergies = [],
      existingConditions = [],
      currentMedications = [],
      notes = "",
      recordedDate,
    } = req.body;

    const record = await HealthRecord.create({
      user: req.user._id,
      title,
      category,
      allergies: sanitizeStringArray(allergies),
      existingConditions: sanitizeStringArray(existingConditions),
      currentMedications: sanitizeStringArray(currentMedications),
      notes,
      recordedDate: recordedDate ? new Date(recordedDate) : new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Health record saved.",
      record,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateHealthRecord(req, res, next) {
  try {
    const record = await HealthRecord.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Health record not found.",
      });
    }

    const {
      title,
      category,
      allergies,
      existingConditions,
      currentMedications,
      notes,
      recordedDate,
    } = req.body;

    if (title !== undefined) record.title = title;
    if (category !== undefined) record.category = category;
    if (allergies !== undefined) record.allergies = sanitizeStringArray(allergies);
    if (existingConditions !== undefined) {
      record.existingConditions = sanitizeStringArray(existingConditions);
    }
    if (currentMedications !== undefined) {
      record.currentMedications = sanitizeStringArray(currentMedications);
    }
    if (notes !== undefined) record.notes = notes;
    if (recordedDate !== undefined) record.recordedDate = new Date(recordedDate);

    await record.save();

    return res.status(200).json({
      success: true,
      message: "Health record updated.",
      record,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteHealthRecord(req, res, next) {
  try {
    const deleted = await HealthRecord.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Health record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Health record deleted.",
    });
  } catch (error) {
    return next(error);
  }
}
