import { generateContent } from '@/lib/gemini';
import { processSymptomConversation } from '@/lib/symptomEngine';

export async function POST(request) {
  try {
    const { messages, bodyParts } = await request.json();

    if (!messages || messages.length === 0) {
      return Response.json({
        reply: "Hello! I'm MediSense AI, your triage assistant. Please describe your symptoms.",
        urgency: null,
        conditions: [],
        nextSteps: [],
        complete: false,
      });
    }

    // Try Gemini first
    const systemPrompt = `You are MediSense AI, a professional medical triage assistant. Your job is to:
1. Ask focused follow-up questions about symptoms (ask 2-3 questions before assessing)
2. After gathering enough information, provide a triage assessment

IMPORTANT: Always respond with valid JSON in this exact format:
{
  "reply": "your response or question here",
  "urgency": null | "emergency" | "urgent" | "routine",
  "conditions": ["possible condition 1", "possible condition 2"],
  "nextSteps": ["actionable step 1", "actionable step 2", "step 3"],
  "complete": false | true
}

Rules:
- Set "complete": true only when you have enough info (after 2-3 exchanges minimum)
- Set urgency only when complete is true
- For EMERGENCY symptoms (chest pain, stroke, severe bleeding, can't breathe), set complete:true and urgency:"emergency" immediately
- nextSteps should be practical, actionable advice
- Always end with a reminder that this is informational only
Body parts affected: ${bodyParts?.join(', ') || 'not specified'}`;

    const conversationText = messages
      .map((m) => `${m.role === 'user' ? 'Patient' : 'MediSense'}: ${m.content}`)
      .join('\n');

    const prompt = `${systemPrompt}\n\nConversation so far:\n${conversationText}\n\nMediSense (respond with JSON only):`;

    const text = await generateContent(prompt, true);

    if (text) {
      try {
        const parsed = JSON.parse(text);
        return Response.json(parsed);
      } catch {
        // Fall through to local engine
      }
    }

    // Fallback: local symptom engine
    const result = processSymptomConversation(messages, bodyParts);
    return Response.json(result);

  } catch (error) {
    console.error('Symptom check error:', error);
    // Even on error, use local engine
    try {
      const { messages, bodyParts } = await request.clone().json();
      const result = processSymptomConversation(messages || [], bodyParts || []);
      return Response.json(result);
    } catch {
      return Response.json({
        reply: "I'm sorry, I had trouble processing that. Could you describe your main symptom again?",
        urgency: null,
        conditions: [],
        nextSteps: [],
        complete: false,
      });
    }
  }
}
