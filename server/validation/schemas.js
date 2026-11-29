import { body, param } from "express-validator";

export const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Full name is required.")
    .isLength({ min: 2, max: 80 })
    .withMessage("Full name must be between 2 and 80 characters."),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required.")
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required.")
    .isLength({ min: 8, max: 128 })
    .withMessage("Password must be at least 8 characters long.")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
    .withMessage("Password must contain at least one uppercase letter, one lowercase letter, and one number."),
  body("acceptedTerms")
    .custom((val) => val === true)
    .withMessage("You must agree to the Privacy Policy and Terms of Use."),
];

export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required.")
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required."),
  body("rememberMe").optional().isBoolean().withMessage("rememberMe must be a boolean."),
];

export const forgotPasswordValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Please enter your account email address.")
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),
];

export const profileUpdateValidation = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Full name must be between 2 and 80 characters."),
  body("profile.phone")
    .optional()
    .trim()
    .isLength({ max: 25 })
    .withMessage("Phone number cannot exceed 25 characters."),
  body("profile.ageGroup")
    .optional()
    .isIn(["", "18-29", "30-44", "45-59", "60+", "Prefer not to say"])
    .withMessage("Invalid age group selection."),
  body("profile.preferredLanguage")
    .optional()
    .trim()
    .isLength({ max: 40 })
    .withMessage("Preferred language cannot exceed 40 characters."),
  body("profile.accessibilityNeeds")
    .optional()
    .isArray({ max: 10 })
    .withMessage("Accessibility needs must be a list of up to 10 items."),
  body("profile.careNotes")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Care notes cannot exceed 400 characters."),
  body("profile.emergencyContact.name")
    .optional()
    .trim()
    .isLength({ max: 80 })
    .withMessage("Emergency contact name cannot exceed 80 characters."),
  body("profile.emergencyContact.relationship")
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage("Emergency contact relationship cannot exceed 50 characters."),
];

export const changePasswordValidation = [
  body("currentPassword").notEmpty().withMessage("Current password is required."),
  body("newPassword")
    .notEmpty()
    .withMessage("New password is required.")
    .isLength({ min: 8, max: 128 })
    .withMessage("New password must be at least 8 characters long.")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
    .withMessage("New password must include uppercase, lowercase, and a number."),
];

export const aiChatValidation = [
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Please enter a health question or message.")
    .isLength({ max: 2000 })
    .withMessage("Message cannot exceed 2000 characters."),
];

export const symptomAnalyzeValidation = [
  body("symptoms")
    .isArray({ min: 1, max: 20 })
    .withMessage("Please select between 1 and 20 symptoms."),
  body("symptoms.*")
    .trim()
    .notEmpty()
    .isLength({ max: 100 })
    .withMessage("Each symptom must be 100 characters or fewer."),
  body("duration")
    .isIn(["Less than 24 hours", "1-3 days", "4-7 days", "1-2 weeks", "More than 2 weeks"])
    .withMessage("Please select a valid symptom duration."),
  body("severity")
    .isIn(["Mild", "Moderate", "Severe"])
    .withMessage("Please select a valid severity level."),
  body("notes")
    .optional()
    .trim()
    .isLength({ max: 1500 })
    .withMessage("Additional notes cannot exceed 1500 characters."),
];

export const healthRecordValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Record title is required.")
    .isLength({ min: 2, max: 120 })
    .withMessage("Title must be between 2 and 120 characters."),
  body("category")
    .optional()
    .isIn(["Note", "Allergy", "Condition", "Medication", "Visit Summary"])
    .withMessage("Invalid health record category."),
  body("allergies").optional().isArray({ max: 30 }).withMessage("Too many allergies listed."),
  body("existingConditions")
    .optional()
    .isArray({ max: 30 })
    .withMessage("Too many conditions listed."),
  body("currentMedications")
    .optional()
    .isArray({ max: 30 })
    .withMessage("Too many medications listed."),
  body("notes")
    .optional()
    .trim()
    .isLength({ max: 3000 })
    .withMessage("Notes cannot exceed 3000 characters."),
  body("recordedDate").optional().isISO8601().withMessage("Invalid recorded date."),
];

export const objectIdParam = [
  param("id").isMongoId().withMessage("Invalid record ID."),
];
