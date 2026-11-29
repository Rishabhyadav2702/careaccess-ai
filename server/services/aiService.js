import { env } from "../config/env.js";

const SYSTEM_PROMPT = `You are CareAccess AI, a calm, trustworthy, educational healthcare information assistant.
Strict safety rules you MUST follow:
1. You are NOT a doctor and must never claim to be a licensed clinician.
2. Never provide a definitive medical diagnosis.
3. Never prescribe medications or recommend specific prescription or over-the-counter dosages.
4. Provide clear, accessible, evidence-informed general health education in plain language.
5. Encourage users to consult qualified healthcare professionals for personal medical evaluation.
6. If the user mentions potential emergency or red-flag symptoms (such as chest pain/pressure, severe difficulty breathing, sudden numbness/weakness, slurred speech, severe bleeding, fainting, anaphylaxis, or thoughts of self-harm), strongly advise seeking immediate emergency medical care or calling local emergency services right away. Do not give false reassurance.
7. Keep responses well-structured, concise, empathetic, and easy to read.`;

const URGENT_PATTERNS = [
  /chest\s*(pain|tightness|pressure)/i,
  /(can't|cannot|hard to|difficulty|trouble|shortness\s*of)\s*breath/i,
  /suicid|self[-\s]?harm|kill myself|end my life/i,
  /severe\s*(bleeding|allergic|swelling|headache|abdominal pain)/i,
  /slurred\s*speech|face\s*droop|sudden\s*(weakness|numbness|vision loss)/i,
  /unconscious|passed\s*out|fainting|seizure/i,
  /anaphylaxis|throat\s*(closing|swelling)/i,
  /coughing\s*(up\s*)?blood|vomiting\s*blood/i,
];

export function detectUrgentRedFlags(text = "") {
  return URGENT_PATTERNS.some((pattern) => pattern.test(text));
}

export function isLiveAiConfigured() {
  return Boolean(env.geminiApiKey || env.openaiApiKey);
}

const DEMO_TOPICS = [
  {
    match: /headache|migraine|head\s*pain/i,
    reply: `**[Demo Educational Mode — No Live AI Key Configured]**

Headaches are very common and can stem from a variety of everyday or medical factors.

**Common non-urgent contributors:**
- **Tension or muscle strain:** Stress, prolonged screen use, or neck/shoulder tightness.
- **Dehydration or skipped meals:** Even mild fluid loss or low blood sugar can trigger head pain.
- **Sleep changes or eye strain:** Irregular rest or needing an updated vision check.
- **Sinus congestion or caffeine withdrawal.**

**General supportive steps to discuss or try:**
- Rest in a quiet, dimly lit room and hydrate with water.
- Take screen breaks and check posture.
- Keep a brief headache log (timing, triggers, duration) to share with a clinician.

**When to seek prompt or emergency care:**
Seek urgent medical attention if a headache starts suddenly like a "thunderclap," follows a head injury, or occurs with fever, stiff neck, confusion, vision changes, or weakness.

*Note: This structured educational guide is provided in Demo Mode. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` on the server for live conversational AI responses.*`,
  },
  {
    match: /cold|flu|cough|sore throat|runny nose|sneez/i,
    reply: `**[Demo Educational Mode — No Live AI Key Configured]**

Common colds are typically mild viral infections affecting the upper respiratory tract (nose and throat).

**Typical common cold symptoms:**
- Runny or stuffy nose and sneezing
- Scratchy or sore throat
- Mild cough, fatigue, or low-grade fever
- Symptoms often peak around days 2–3 and gradually ease over 7–10 days.

**General supportive care:**
- Prioritize rest and stay well-hydrated (water, warm broth, herbal tea).
- Use a cool-mist humidifier or warm shower steam to ease congestion.
- Wash hands frequently to reduce spreading viral droplets.

**When to consult a healthcare professional:**
Contact a doctor if symptoms worsen after a week, a high or persistent fever develops, you experience ear or severe sinus pain, or if you have shortness of breath or chest discomfort.

*Note: This structured educational guide is provided in Demo Mode. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` on the server for live conversational AI responses.*`,
  },
  {
    match: /sleep|insomnia|tired|rest|fatigue/i,
    reply: `**[Demo Educational Mode — No Live AI Key Configured]**

Healthy, consistent sleep supports immune health, mood, and cognitive recovery.

**Evidence-informed sleep hygiene habits:**
- **Consistent schedule:** Aim to wake up and go to bed at similar times each day, including weekends.
- **Wind-down routine:** Dim lights and step away from bright screens 30–60 minutes before bed.
- **Sleep environment:** Keep your bedroom cool, dark, and quiet.
- **Daytime habits:** Get morning natural light, stay physically active earlier in the day, and limit caffeine in the afternoon/evening.

**When to talk to a clinician:**
If sleep difficulties last several weeks, leave you excessively sleepy during the day, or are accompanied by loud snoring or gasping, consider discussing a sleep evaluation with a qualified healthcare provider.

*Note: This structured educational guide is provided in Demo Mode. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` on the server for live conversational AI responses.*`,
  },
  {
    match: /dehydrat|water|thirst|fluid/i,
    reply: `**[Demo Educational Mode — No Live AI Key Configured]**

Dehydration happens when your body loses more fluids than it takes in, affecting normal body functions.

**Common signs of mild to moderate dehydration:**
- Increased thirst and dry mouth or lips
- Darker yellow urine or urinating less frequently than usual
- Lightheadedness, fatigue, or mild headache

**General hydration tips:**
- Sip water steadily throughout the day rather than waiting until you feel very thirsty.
- Increase fluids during hot weather, exercise, fever, vomiting, or diarrhea (oral rehydration solutions can help replace electrolytes when illness causes fluid loss).

**When to seek urgent care:**
Seek immediate medical care if someone shows confusion, extreme drowsiness, inability to keep fluids down, very little or no urination, or dizziness when standing.

*Note: This structured educational guide is provided in Demo Mode. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` on the server for live conversational AI responses.*`,
  },
  {
    match: /ask my doctor|prepare|appointment|visit/i,
    reply: `**[Demo Educational Mode — No Live AI Key Configured]**

Preparing a few focused questions helps you get the most out of a medical appointment.

**Helpful questions to bring to your clinician:**
1. *"What are the most likely reasons for these symptoms, and what else should we rule out?"*
2. *"Are there any tests or evaluations you recommend, and what will they tell us?"*
3. *"What warning signs should prompt me to seek urgent care or follow up sooner?"*
4. *"What safe self-care or treatment options fit my health history and current medications?"*
5. *"How long should it take before I notice improvement, and when should we follow up?"*

**Tip:** Bring a written list of your symptom timeline, current medications, and allergies—you can track these in your CareAccess **Health History** page before your visit.

*Note: This structured educational guide is provided in Demo Mode. Configure \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` on the server for live conversational AI responses.*`,
  },
];

function buildDemoReply(message, urgent) {
  if (urgent) {
    return `**[URGENT SAFETY NOTICE — Demo Educational Mode]**

Your message mentions symptoms that could indicate a **medical emergency or urgent condition**.

**Please take immediate action:**
- **Call your local emergency services** (such as 911, 112, or 999) or go to the **nearest hospital emergency department** right away.
- Do not wait to see if severe symptoms pass on their own, and do not drive yourself if you feel faint, short of breath, or have chest pain.
- If you are experiencing thoughts of self-harm or a mental health crisis, please contact your local emergency number or a crisis support helpline immediately.

CareAccess AI cannot provide emergency triage, diagnoses, or urgent medical care.

*Mode notice: No live AI API key is currently configured on the server; this automated safety response is shown to prioritize your safety.*`;
  }

  for (const topic of DEMO_TOPICS) {
    if (topic.match.test(message)) {
      return topic.reply;
    }
  }

  return `**[Demo Educational Mode — No Live AI Key Configured]**

Thank you for your question about: *"${message.slice(0, 140)}${message.length > 140 ? "..." : ""}"*

CareAccess AI is currently running in **Demo Educational Mode** because no live AI provider API key (\`GEMINI_API_KEY\` or \`OPENAI_API_KEY\`) is configured on the backend server.

**General health guidance steps you can take right now:**
- Use the **Symptom Information Tool** in your dashboard to log specific symptoms, duration, and severity for structured educational guidance.
- Note any allergies, existing conditions, and medications in **Health History** so you have them ready for a clinician.
- Consult a licensed healthcare professional for advice tailored to your personal medical history.

To enable full conversational AI responses, add a valid \`GEMINI_API_KEY\` or \`OPENAI_API_KEY\` to \`server/.env\` and restart the backend server.`;
}

async function callGemini(history, message) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    env.geminiModel
  )}:generateContent?key=${encodeURIComponent(env.geminiApiKey)}`;

  const contents = [
    ...history.slice(-8).map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API responded with status ${response.status}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) {
    throw new Error("Empty response from Gemini API");
  }
  return text;
}

async function callOpenAI(history, message) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.openaiApiKey}`,
    },
    body: JSON.stringify({
      model: env.openaiModel,
      temperature: 0.4,
      max_tokens: 700,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.slice(-8).map((item) => ({
          role: item.role,
          content: item.content,
        })),
        { role: "user", content: message },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API responded with status ${response.status}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) {
    throw new Error("Empty response from OpenAI API");
  }
  return text;
}

export async function generateHealthAssistantReply({ message, history = [] }) {
  const urgencyDetected = detectUrgentRedFlags(message);

  if (env.geminiApiKey) {
    try {
      const reply = await callGemini(history, message);
      return {
        reply,
        mode: "live-ai",
        provider: `gemini (${env.geminiModel})`,
        urgencyDetected,
      };
    } catch {
      // Fall back transparently to demo mode if the upstream API call fails
      return {
        reply:
          buildDemoReply(message, urgencyDetected) +
          "\n\n*(Live AI provider was unreachable for this request, so CareAccess AI switched safely to Demo Educational Mode.)*",
        mode: "demo",
        provider: "educational-fallback",
        urgencyDetected,
      };
    }
  }

  if (env.openaiApiKey) {
    try {
      const reply = await callOpenAI(history, message);
      return {
        reply,
        mode: "live-ai",
        provider: `openai (${env.openaiModel})`,
        urgencyDetected,
      };
    } catch {
      return {
        reply:
          buildDemoReply(message, urgencyDetected) +
          "\n\n*(Live AI provider was unreachable for this request, so CareAccess AI switched safely to Demo Educational Mode.)*",
        mode: "demo",
        provider: "educational-fallback",
        urgencyDetected,
      };
    }
  }

  return {
    reply: buildDemoReply(message, urgencyDetected),
    mode: "demo",
    provider: "educational-demo",
    urgencyDetected,
  };
}
