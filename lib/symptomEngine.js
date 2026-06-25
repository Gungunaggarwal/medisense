/**
 * Local symptom triage engine.
 * Used when no Gemini API key is available.
 * Implements a 4-step conversation flow.
 */

const SYMPTOM_KEYWORDS = {
  emergency: [
    'chest pain', 'chest pressure', 'heart attack', 'can\'t breathe', 'cannot breathe',
    'difficulty breathing', 'shortness of breath', 'stroke', 'unconscious', 'seizure',
    'severe bleeding', 'coughing blood', 'vomiting blood', 'sudden confusion',
    'face drooping', 'arm weakness', 'slurred speech', 'severe head injury',
    'loss of consciousness', 'anaphylaxis', 'allergic reaction', 'swollen throat',
    'blue lips', 'overdose',
  ],
  urgent: [
    'high fever', 'fever above 39', 'fever 39', 'fever 40', 'severe pain',
    'broken bone', 'fracture', 'deep cut', 'stitches', 'urinary infection',
    'uti', 'ear infection', 'eye pain', 'vision changes', 'sudden vision',
    'severe headache', 'migraine', 'asthma attack', 'wheezing', 'infection',
    'appendix', 'appendicitis', 'kidney pain', 'back pain severe', 'vomiting',
    'diarrhea severe', 'dehydration',
  ],
  headache: [
    'headache', 'head pain', 'head ache', 'migraine', 'pressure in head', 'throbbing',
  ],
  fever: ['fever', 'temperature', 'hot', 'chills', 'sweating', 'shivering'],
  cough: ['cough', 'coughing', 'sore throat', 'throat', 'cold', 'runny nose', 'congestion'],
  stomach: ['stomach', 'nausea', 'vomit', 'diarrhea', 'abdominal', 'abdomen', 'belly', 'bloating', 'gas', 'indigestion'],
  pain: ['pain', 'ache', 'sore', 'hurt', 'burning', 'stinging', 'tender'],
  skin: ['rash', 'itching', 'hives', 'skin', 'redness', 'swelling', 'blister'],
  joints: ['joint', 'knee', 'ankle', 'wrist', 'elbow', 'shoulder', 'stiffness', 'arthritis'],
  fatigue: ['fatigue', 'tired', 'exhausted', 'weakness', 'weak', 'dizzy', 'dizziness', 'lightheaded'],
  arm: ['arm', 'wrist', 'elbow', 'forearm', 'hand'],
  leg: ['leg', 'knee', 'ankle', 'foot', 'calf', 'thigh'],
  back: ['back', 'spine', 'lower back', 'upper back'],
};

function detectCategory(text) {
  const lower = text.toLowerCase();
  for (const [cat, keywords] of Object.entries(SYMPTOM_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) return cat;
  }
  return 'general';
}

function detectUrgency(text) {
  const lower = text.toLowerCase();
  if (SYMPTOM_KEYWORDS.emergency.some((kw) => lower.includes(kw))) return 'emergency';
  if (SYMPTOM_KEYWORDS.urgent.some((kw) => lower.includes(kw))) return 'urgent';
  return null;
}

const FOLLOW_UP_QUESTIONS = {
  headache: [
    'How long have you had this headache? Is it on one side or both sides?',
    'On a scale of 1-10, how severe is the pain? Are you also experiencing nausea, sensitivity to light, or vision changes?',
    'Is this a new type of headache for you, or one you\'ve had before? Have you taken any pain medication?',
  ],
  fever: [
    'What is your temperature reading? Have you been able to measure it?',
    'How long have you had the fever? Do you have any other symptoms like sore throat, body aches, or rash?',
    'Are you able to keep fluids down? Have you taken any fever-reducing medication like Paracetamol?',
  ],
  cough: [
    'How long have you had this cough? Is it dry or producing mucus/phlegm?',
    'Do you have any other symptoms like fever, sore throat, runny nose, or chest pain when coughing?',
    'Is the cough getting worse, better, or staying the same? Do you smoke or have asthma?',
  ],
  stomach: [
    'When did your stomach symptoms start? How severe are they on a scale of 1-10?',
    'Have you had any vomiting or diarrhea? Can you identify anything that may have triggered this (food, stress, medication)?',
    'Are you able to keep fluids down? Do you have any fever or blood in your stool?',
  ],
  pain: [
    'Can you describe the pain — is it sharp, dull, burning, or throbbing? When did it start?',
    'Does anything make the pain better or worse (rest, movement, heat, cold)? Rate it 1-10.',
    'Is this a new pain or something you\'ve had before? Have you had any injury or fall recently?',
  ],
  arm: [
    'Can you describe the pain — sharp, dull, or aching? When did it start and was there any injury?',
    'Is there any swelling, bruising, or numbness? Can you move your arm normally?',
    'Rate the pain 1-10. Does the pain radiate to your chest or neck?',
  ],
  leg: [
    'Where exactly in your leg is the pain? When did it start — was there any injury or fall?',
    'Is there swelling, redness, or warmth? Are you able to put weight on it?',
    'Rate the pain 1-10. Do you have any history of blood clots or varicose veins?',
  ],
  fatigue: [
    'How long have you been feeling tired/weak? Is it constant or does it come and go?',
    'Are you getting enough sleep? Do you have any other symptoms like fever, weight changes, or mood changes?',
    'Have you noticed any changes in appetite, heart palpitations, or shortness of breath with activity?',
  ],
  skin: [
    'When did the skin symptoms appear? Can you describe the rash — is it raised, flat, blistered, or scaly?',
    'Is it spreading? Do you have itching, pain, or burning? Did you use any new products or eat new foods recently?',
    'Is there any fever along with the rash? Have you been in contact with anyone who is ill?',
  ],
  back: [
    'Where exactly is the back pain — lower, middle, or upper back? When did it start?',
    'Did it come on suddenly or gradually? Was there any injury, lifting, or unusual activity?',
    'Does the pain radiate down your legs? Rate it 1-10. Do you have any numbness or tingling?',
  ],
  general: [
    'Can you describe your symptoms in more detail? When did they start?',
    'How severe are your symptoms on a scale of 1-10? Do you have any other symptoms along with this?',
    'Do you have any relevant medical history (chronic conditions, medications, allergies)? Has anyone around you been ill?',
  ],
};

const ASSESSMENTS = {
  emergency: {
    urgency: 'emergency',
    conditions: ['Potentially life-threatening condition requiring immediate evaluation'],
    nextSteps: [
      'Call emergency services (911/112) immediately or go to the nearest Emergency Room',
      'Do not drive yourself — call an ambulance',
      'Stay calm and stay on the line with emergency services',
    ],
  },
  urgent: {
    urgency: 'urgent',
    conditions: ['Condition requiring prompt medical attention'],
    nextSteps: [
      'Visit an urgent care clinic or your doctor today — within a few hours',
      'If symptoms worsen significantly, go to the Emergency Room',
      'Rest, stay hydrated, and monitor your symptoms closely',
    ],
  },
  headache: {
    urgency: 'routine',
    conditions: ['Tension headache', 'Migraine', 'Dehydration-related headache'],
    nextSteps: [
      'Take OTC pain relief (Paracetamol or Ibuprofen) at recommended doses',
      'Rest in a quiet, dark room and stay hydrated',
      'Apply a cold or warm compress to your forehead',
      'See a doctor if headaches are frequent, worsening, or accompanied by fever/vision changes',
    ],
  },
  fever: {
    urgency: 'routine',
    conditions: ['Viral infection (common cold, flu)', 'Bacterial infection'],
    nextSteps: [
      'Take Paracetamol (1g max) to reduce fever — do not exceed 4g/day',
      'Stay well-hydrated with water, electrolyte drinks, or broth',
      'Rest and monitor your temperature every 4-6 hours',
      'Seek urgent care if fever exceeds 39.5°C (103°F), or you have difficulty breathing or a severe rash',
    ],
  },
  cough: {
    urgency: 'routine',
    conditions: ['Upper respiratory tract infection (common cold)', 'Viral pharyngitis', 'Allergic rhinitis'],
    nextSteps: [
      'Stay hydrated and rest — most viral coughs resolve in 7-10 days',
      'Honey and warm liquids can help soothe the throat',
      'Lozenges or over-the-counter cough suppressants may provide relief',
      'See a doctor if cough lasts more than 3 weeks, produces blood-stained mucus, or is accompanied by high fever',
    ],
  },
  stomach: {
    urgency: 'routine',
    conditions: ['Gastroenteritis (stomach bug)', 'Indigestion / Dyspepsia', 'Food intolerance'],
    nextSteps: [
      'Rest your stomach — start with clear fluids (water, broth, diluted juice)',
      'Once feeling better, try bland foods (rice, toast, bananas)',
      'Avoid dairy, fatty, or spicy foods until fully recovered',
      'See a doctor if you cannot keep fluids down for 24 hours, notice blood, or have severe abdominal pain',
    ],
  },
  pain: {
    urgency: 'routine',
    conditions: ['Musculoskeletal pain', 'Soft tissue injury', 'Inflammation'],
    nextSteps: [
      'Rest the affected area and avoid activities that worsen pain',
      'Apply ice (first 48 hours) then heat for muscle/joint pain',
      'OTC pain relief (Paracetamol or Ibuprofen) can help with mild-moderate pain',
      'See a doctor if pain is severe, worsening, or associated with numbness/weakness',
    ],
  },
  arm: {
    urgency: 'routine',
    conditions: ['Muscle strain', 'Nerve irritation (e.g., pinched nerve)', 'Tendinitis'],
    nextSteps: [
      'Rest the arm and avoid movements that aggravate the pain',
      'Apply ice for 15-20 minutes several times a day for the first 2-3 days',
      'Take OTC pain relief as needed',
      'Seek urgent care if there is significant swelling, deformity, inability to move the arm, or pain spreading to chest',
    ],
  },
  leg: {
    urgency: 'routine',
    conditions: ['Muscle cramp or strain', 'Ligament sprain', 'Shin splints (if activity-related)'],
    nextSteps: [
      'Rest and elevate the leg to reduce swelling',
      'Apply ice packs for 20 minutes several times a day',
      'Gentle stretching and OTC anti-inflammatories can help',
      'Seek urgent care if the leg is swollen, red, warm, and painful — this can indicate a blood clot (DVT)',
    ],
  },
  back: {
    urgency: 'routine',
    conditions: ['Muscle strain or spasm', 'Poor posture', 'Intervertebral disc irritation'],
    nextSteps: [
      'Apply heat or cold to the affected area for 15-20 minutes at a time',
      'OTC pain relief (Ibuprofen or Paracetamol) and gentle movement often help',
      'Avoid prolonged bed rest — light activity is usually better than complete rest',
      'See a doctor if pain radiates down the leg, causes numbness/weakness, or follows an injury',
    ],
  },
  fatigue: {
    urgency: 'routine',
    conditions: ['Fatigue due to poor sleep', 'Stress or anxiety', 'Mild anemia or nutritional deficiency'],
    nextSteps: [
      'Ensure 7-9 hours of quality sleep per night',
      'Stay hydrated and maintain regular balanced meals',
      'Moderate exercise (a short walk) often improves energy levels',
      'See a doctor if fatigue persists more than 2 weeks, especially with weight changes, heart palpitations, or shortness of breath',
    ],
  },
  skin: {
    urgency: 'routine',
    conditions: ['Allergic contact dermatitis', 'Eczema', 'Heat rash'],
    nextSteps: [
      'Avoid potential triggers (new soaps, lotions, foods, or plant contact)',
      'Apply a cool compress to relieve itching',
      'Over-the-counter hydrocortisone cream (1%) can help mild rashes',
      'Seek urgent care if the rash is rapidly spreading, blistering, or associated with fever or difficulty breathing',
    ],
  },
  general: {
    urgency: 'routine',
    conditions: ['General illness — further evaluation recommended'],
    nextSteps: [
      'Monitor your symptoms closely over the next 24-48 hours',
      'Rest, stay hydrated, and eat light nutritious meals',
      'Note if symptoms are improving, staying the same, or worsening',
      'Schedule an appointment with your GP if symptoms persist or worsen',
    ],
  },
};

/**
 * Process a symptom conversation and return the next reply.
 * @param {Array} messages - Array of {role, content} objects (excluding initial AI greeting)
 * @param {Array} bodyParts - Selected body parts from map
 */
export function processSymptomConversation(messages, bodyParts = []) {
  const userMessages = messages.filter((m) => m.role === 'user');
  const allUserText = userMessages.map((m) => m.content).join(' ');
  const latestMessage = userMessages[userMessages.length - 1]?.content || '';

  // Check for emergency immediately
  const immediateUrgency = detectUrgency(allUserText);
  if (immediateUrgency === 'emergency') {
    return {
      reply: '🚨 **This sounds serious.** Based on what you\'ve described, you may need immediate emergency care. Please call emergency services (911/112) or have someone take you to the nearest Emergency Room right away. Do not drive yourself.',
      urgency: 'emergency',
      conditions: ASSESSMENTS.emergency.conditions,
      nextSteps: ASSESSMENTS.emergency.nextSteps,
      complete: true,
    };
  }

  // Detect the category from all user messages
  const category = detectCategory(allUserText) !== 'general'
    ? detectCategory(allUserText)
    : detectCategory(bodyParts.join(' '));

  const questions = FOLLOW_UP_QUESTIONS[category] || FOLLOW_UP_QUESTIONS.general;
  const questionIndex = userMessages.length - 1; // 0-indexed

  // Still collecting info (first 2-3 exchanges)
  if (questionIndex < questions.length && userMessages.length < 3) {
    return {
      reply: questions[questionIndex] || questions[questions.length - 1],
      urgency: null,
      conditions: [],
      nextSteps: [],
      complete: false,
    };
  }

  // After enough exchanges, give assessment
  const urgencyFromHistory = detectUrgency(allUserText);
  const assessmentKey = urgencyFromHistory || category;
  const assessment = ASSESSMENTS[assessmentKey] || ASSESSMENTS.general;

  const severityMatch = allUserText.match(/\b([1-9]|10)\b.*?(\/10|out of)/i);
  const severityNum = severityMatch ? parseInt(severityMatch[1]) : null;

  let finalUrgency = assessment.urgency;
  if (severityNum && severityNum >= 8 && finalUrgency === 'routine') {
    finalUrgency = 'urgent';
  }

  const replyText = `Thank you for sharing that information. Based on your symptoms${bodyParts.length > 0 ? ` in the ${bodyParts.join(', ')} area` : ''}, here is my assessment:\n\n${
    finalUrgency === 'urgent'
      ? 'Your symptoms warrant prompt medical attention. Please see a doctor today or visit urgent care.'
      : finalUrgency === 'emergency'
      ? 'This appears to be a medical emergency. Please seek immediate care.'
      : 'Your symptoms appear to be manageable at home for now, but monitor them closely.'
  }\n\n⚠️ Remember: this is an AI triage tool, not a medical diagnosis. Always consult a healthcare professional.`;

  return {
    reply: replyText,
    urgency: finalUrgency,
    conditions: assessment.conditions,
    nextSteps: assessment.nextSteps,
    complete: true,
  };
}
