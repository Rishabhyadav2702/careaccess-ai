import { detectUrgentRedFlags } from "./aiService.js";

const RED_FLAG_SYMPTOMS = new Set([
  "Chest pain or pressure",
  "Shortness of breath",
  "Sudden weakness or numbness",
  "Difficulty speaking or confusion",
  "Severe allergic reaction",
  "Fainting or loss of consciousness",
  "Severe uncontrolled bleeding",
  "Severe sudden headache",
]);

const SYMPTOM_GUIDANCE_MAP = {
  Headache: {
    context: "Headaches often relate to tension, dehydration, eye strain, sinus pressure, or migraine patterns.",
    care: "Rest in a calm space, drink water, and note triggers or timing.",
  },
  Fever: {
    context: "Fever is commonly part of the body's immune response to viral or bacterial infections.",
    care: "Stay hydrated, rest, and monitor temperature changes over time.",
  },
  Cough: {
    context: "Coughs frequently follow upper respiratory infections, allergies, or airway irritation.",
    care: "Warm fluids, honey (for adults/children over 1 year), or cool-mist humidity may soothe throat irritation.",
  },
  "Sore throat": {
    context: "A sore throat is commonly caused by viral infections, dry air, or seasonal allergies.",
    care: "Warm saltwater gargles and soothing fluids can help maintain comfort.",
  },
  Fatigue: {
    context: "Persistent tiredness can stem from sleep disruption, stress, recovery from illness, hydration, or nutritional factors.",
    care: "Track sleep patterns, hydration, and activity tolerance to share with a clinician.",
  },
  Dizziness: {
    context: "Lightheadedness may occur with dehydration, standing up quickly, inner-ear issues, or fatigue.",
    care: "Sit or lie down safely if dizzy, hydrate slowly, and avoid sudden posture changes.",
  },
  "Nausea or stomach upset": {
    context: "Digestive upset often relates to mild viral gastroenteritis, food sensitivity, reflux, or stress.",
    care: "Take small, frequent sips of fluids and choose bland, gentle foods as tolerated.",
  },
  "Joint or muscle ache": {
    context: "Muscle or joint discomfort can follow physical strain, viral illness, or overuse.",
    care: "Gentle rest and noting whether pain is localized or swelling is present helps guide evaluation.",
  },
};

export const SYMPTOM_CATALOG = [
  { category: "General", items: ["Fever", "Fatigue", "Chills", "Unexplained weight change", "Swollen glands"] },
  { category: "Head & Neurological", items: ["Headache", "Severe sudden headache", "Dizziness", "Vision changes", "Sudden weakness or numbness", "Difficulty speaking or confusion", "Fainting or loss of consciousness"] },
  { category: "Respiratory & Chest", items: ["Cough", "Sore throat", "Runny or congested nose", "Shortness of breath", "Chest pain or pressure"] },
  { category: "Digestive", items: ["Nausea or stomach upset", "Abdominal discomfort", "Diarrhea", "Loss of appetite"] },
  { category: "Musculoskeletal & Skin", items: ["Joint or muscle ache", "Back pain", "Skin rash or hives", "Severe allergic reaction", "Severe uncontrolled bleeding"] },
];

export function analyzeSymptomsEducational({ symptoms, duration, severity, notes = "" }) {
  const hasRedFlagSymptom = symptoms.some((symptom) => RED_FLAG_SYMPTOMS.has(symptom));
  const hasUrgentNotes = detectUrgentRedFlags(notes);
  const redFlagsDetected = hasRedFlagSymptom || hasUrgentNotes;

  let urgencyLevel = "routine";
  let urgencyLabel = "General Educational Guidance — Monitor & Routine Care";
  let summary =
    "Based on the non-emergency details entered, monitoring your symptoms and scheduling a routine visit with a healthcare professional if they persist is a reasonable step.";

  if (redFlagsDetected) {
    urgencyLevel = "urgent-emergency";
    urgencyLabel = "Immediate Emergency Attention Recommended";
    summary =
      "One or more selected symptoms or notes may indicate an urgent or potentially serious medical situation. Please contact local emergency services or visit the nearest emergency department immediately.";
  } else if (
    severity === "Severe" ||
    duration === "1-2 weeks" ||
    duration === "More than 2 weeks"
  ) {
    urgencyLevel = "prompt-care";
    urgencyLabel = "Prompt Medical Evaluation Recommended";
    summary =
      "Because your symptoms are marked as severe or have lasted a week or longer, scheduling a prompt evaluation with a qualified clinician or urgent care provider is recommended.";
  }

  const educationalContext = [];
  const selfCareConsiderations = [];

  for (const symptom of symptoms) {
    const info = SYMPTOM_GUIDANCE_MAP[symptom];
    if (info) {
      educationalContext.push(`${symptom}: ${info.context}`);
      selfCareConsiderations.push(`${symptom}: ${info.care}`);
    }
  }

  if (educationalContext.length === 0) {
    educationalContext.push(
      `Your reported symptoms (${symptoms.join(", ")}) can have several benign or medical explanations depending on your personal history, age, and recent exposures.`
    );
  }

  if (selfCareConsiderations.length === 0 && !redFlagsDetected) {
    selfCareConsiderations.push(
      "Rest, stay hydrated, and keep a brief timeline of symptom changes, triggers, and any medications taken."
    );
  }

  if (redFlagsDetected) {
    selfCareConsiderations.unshift(
      "Do not rely on home self-care for red-flag symptoms. Seek immediate in-person emergency evaluation."
    );
  }

  const whenToSeekCare = [
    "Seek emergency care immediately for chest pain, trouble breathing, sudden weakness/numbness, confusion, fainting, severe bleeding, or throat/facial swelling.",
    "Contact a healthcare provider promptly if symptoms worsen rapidly, a high fever persists, or you cannot keep fluids down.",
    "Consult a clinician earlier if you have chronic conditions, are pregnant, are older, or take immune-suppressing medications.",
  ];

  const questionsForDoctor = [
    `What could explain ${symptoms.slice(0, 3).join(", ")} lasting ${duration.toLowerCase()}?`,
    "Are there specific warning signs I should watch for that require urgent re-evaluation?",
    "Which tests, supportive care options, or follow-up steps do you recommend given my health history?",
  ];

  return {
    urgencyLevel,
    urgencyLabel,
    summary,
    educationalContext,
    selfCareConsiderations,
    whenToSeekCare,
    questionsForDoctor,
    redFlagsDetected,
    disclaimer:
      "Educational information only — not a medical diagnosis, triage guarantee, or prescription. CareAccess AI does not calculate disease probabilities. Always consult a qualified healthcare professional.",
    mode: "educational-guide",
  };
}
