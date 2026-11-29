import HealthResource from "../models/HealthResource.js";

export const DEFAULT_HEALTH_RESOURCES = [
  {
    slug: "preparing-for-your-doctor-appointment",
    title: "How to Prepare for a Medical Appointment",
    category: "Preventive Care",
    summary:
      "A practical checklist to help you organize symptoms, medications, and accessibility needs before visiting a clinic.",
    readTime: "4 min read",
    content: [
      "Medical appointments can feel rushed, especially when you are managing discomfort or navigating an unfamiliar clinic. Taking ten minutes to prepare beforehand helps you and your clinician focus on what matters most.",
      "Start by writing down your main symptoms, when they began, what makes them better or worse, and how they affect daily activities. Having concrete timelines prevents important details from being forgotten.",
      "Bring an up-to-date list of all prescription medications, over-the-counter items, supplements, and known allergies. If you use mobility aids or need communication accommodations (such as large-print materials or sign language interpretation), call the clinic ahead so they can prepare.",
    ],
    keyTakeaways: [
      "Write down your top 2–3 questions before the visit.",
      "Keep a current list of medications, doses, and allergies.",
      "Confirm clinic accessibility features (ramps, elevators, seating) ahead of travel.",
    ],
    sourceNote: "General patient-navigation education aligned with standard primary care communication practices.",
    reviewedDate: "2026-10",
  },
  {
    slug: "understanding-hydration-and-electrolytes",
    title: "Hydration Basics: Recognizing Mild Dehydration Early",
    category: "Nutrition & Hydration",
    summary:
      "Learn how fluid balance affects energy, headaches, and recovery, plus practical signs to watch for.",
    readTime: "4 min read",
    content: [
      "Water supports temperature regulation, circulation, digestion, and cognitive focus. Even mild dehydration can contribute to fatigue, dry mouth, and headaches.",
      "A simple day-to-day check is urine color: pale straw-colored urine usually suggests adequate hydration, while dark yellow urine or infrequent urination often signals you need more fluids.",
      "During fever, hot weather, or stomach illness with vomiting or diarrhea, your body loses electrolytes alongside water. Oral rehydration solutions or broths help replace both fluids and essential salts gently.",
    ],
    keyTakeaways: [
      "Sip fluids steadily throughout the day rather than all at once.",
      "Increase fluid intake during warm weather, exercise, or fever.",
      "Seek urgent care if someone is confused, faint, or unable to keep fluids down.",
    ],
    sourceNote: "Educational hydration guidance based on general public-health principles.",
    reviewedDate: "2026-10",
  },
  {
    slug: "evidence-informed-sleep-hygiene",
    title: "Building Better Sleep Habits Without Guesswork",
    category: "Wellness & Sleep",
    summary:
      "Practical environmental and behavioral adjustments that support more consistent, restorative rest.",
    readTime: "5 min read",
    content: [
      "Restorative sleep depends heavily on your circadian rhythm—your body's internal 24-hour clock. Going to bed and waking up at consistent times helps stabilize that rhythm more effectively than occasional long weekend lie-ins.",
      "Light exposure plays a powerful role: getting natural daylight soon after waking signals alertness, while dimming overhead lights and reducing screen glare an hour before bed supports natural melatonin release.",
      "If you lie awake for more than 20–30 minutes feeling frustrated, stepping out of bed to read something calm in dim light until drowsy can help prevent your brain from associating bed with wakefulness.",
    ],
    keyTakeaways: [
      "Keep wake and sleep times consistent within about 30–60 minutes daily.",
      "Limit caffeine in the late afternoon and evening.",
      "Discuss persistent insomnia, loud snoring, or daytime sleepiness with a clinician.",
    ],
    sourceNote: "General sleep-health education; persistent sleep disorders require clinical evaluation.",
    reviewedDate: "2026-10",
  },
  {
    slug: "recognizing-emergency-warning-signs",
    title: "When to Seek Emergency Care vs. Routine Clinic Visits",
    category: "Preventive Care",
    summary:
      "Clear examples of red-flag symptoms that warrant immediate emergency attention rather than waiting for an appointment.",
    readTime: "5 min read",
    content: [
      "Deciding whether a symptom can wait for a primary care visit or needs emergency attention can be stressful. Knowing clear emergency warning signs helps reduce dangerous delays.",
      "Time-sensitive emergencies include chest pain or pressure, sudden difficulty breathing, sudden weakness or numbness on one side, slurred speech, facial drooping, severe allergic reactions with swelling, or heavy uncontrolled bleeding.",
      "When in doubt about severe, sudden, or rapidly worsening symptoms, err on the side of caution and contact local emergency services or go to the nearest emergency department.",
    ],
    keyTakeaways: [
      "Do not drive yourself to the hospital if experiencing chest pain, severe dizziness, or breathing trouble.",
      "Rapid stroke warning signs (face drooping, arm weakness, speech difficulty) require immediate emergency care.",
      "Routine clinics are best for stable, mild symptoms and preventive checkups.",
    ],
    sourceNote: "Public emergency-awareness education; always follow local emergency service guidance.",
    reviewedDate: "2026-10",
  },
  {
    slug: "managing-stress-and-mental-wellbeing",
    title: "Everyday Strategies for Managing Stress and Burnout",
    category: "Mental Health",
    summary:
      "Grounding techniques, realistic boundaries, and knowing when to reach out for professional mental health support.",
    readTime: "4 min read",
    content: [
      "Ongoing stress affects both mental focus and physical health, contributing to muscle tension, disrupted sleep, and digestive discomfort.",
      "Brief daily resets—such as slow diaphragmatic breathing, a 15-minute walk outdoors, or breaking overwhelming tasks into single small actions—help calm the nervous system.",
      "Mental health deserves the same care as physical health. If persistent sadness, anxiety, or burnout interferes with work, sleep, or relationships for more than two weeks, speaking with a qualified healthcare or mental health professional can provide meaningful support.",
    ],
    keyTakeaways: [
      "Short breathing exercises and movement breaks help regulate daily stress.",
      "Stay connected with trusted friends, family, or support groups.",
      "In a crisis or thoughts of self-harm, contact local emergency or crisis support immediately.",
    ],
    sourceNote: "General wellness information; not a substitute for therapy or psychiatric care.",
    reviewedDate: "2026-10",
  },
  {
    slug: "navigating-accessible-healthcare-facilities",
    title: "Planning Accessible Healthcare Visits Before You Travel",
    category: "Accessibility & Care Navigation",
    summary:
      "Questions to check regarding physical, sensory, and communication accessibility at clinics and hospitals.",
    readTime: "4 min read",
    content: [
      "Accessible healthcare goes beyond having a ramp at the front door. True accessibility includes step-free examination rooms, height-adjustable exam tables, accessible restrooms, clear signage, and communication support.",
      "Before visiting a new clinic, consider calling reception to confirm elevator status, drop-off zones near the entrance, and whether diagnostic equipment accommodates wheelchairs or mobility aids.",
      "Patients with vision or hearing needs can also request digital intake forms compatible with screen readers, large-print after-visit summaries, or quiet waiting areas when available.",
    ],
    keyTakeaways: [
      "Confirm entrance, elevator, and exam-room accessibility ahead of appointments.",
      "Record your accessibility preferences in your CareAccess profile for quick reference.",
      "Ask clinics about digital or large-print instructions if needed.",
    ],
    sourceNote: "CareAccess AI care-navigation guide designed for inclusive healthcare access.",
    reviewedDate: "2026-10",
  },
];

export async function ensureResourcesSeeded() {
  const count = await HealthResource.countDocuments();
  if (count === 0) {
    await HealthResource.insertMany(DEFAULT_HEALTH_RESOURCES);
  }
}
