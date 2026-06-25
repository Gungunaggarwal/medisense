import { generateContent } from '@/lib/gemini';
import { checkInteractionsLocally } from '@/lib/drugDatabase';

export async function POST(request) {
  try {
    const { medications } = await request.json();

    if (!medications || medications.length < 1) {
      return Response.json({ interactions: [], foodWarnings: [], drugDetails: [], safeCount: 0, totalChecked: 0 });
    }

    // Try Gemini first
    const prompt = `You are a clinical pharmacist. Analyze drug interactions for these medications: ${medications.join(', ')}

Return ONLY valid JSON:
{
  "interactions": [
    {
      "drug1": "Drug name",
      "drug2": "Drug name",
      "severity": "major | moderate | minor",
      "description": "Plain English explanation of the interaction and effects on the patient",
      "recommendation": "Specific advice for the patient"
    }
  ],
  "foodWarnings": [
    {
      "drug": "Drug name",
      "food": "Food or substance",
      "reason": "Plain English explanation of why to avoid it"
    }
  ],
  "drugDetails": [
    {
      "name": "Drug name as entered",
      "displayName": "Full drug name (generic)",
      "sideEffects": "Common side effects in plain English",
      "maxDose": "Standard dosing information",
      "known": true
    }
  ],
  "safeCount": <number of safe drug pairs>,
  "totalChecked": <total pairs checked>,
  "source": "gemini"
}

Be thorough. For single medications, leave interactions empty and focus on food warnings and drug details. Use plain patient-friendly English. Include real information for drugs like Saridon (paracetamol + caffeine combination), Crocin, Dolo, etc.`;

    const text = await generateContent(prompt, true);

    if (text) {
      try {
        const parsed = JSON.parse(text);
        // Use Gemini result if it returned valid JSON with any meaningful content
        if (parsed && typeof parsed === 'object') {
          // Ensure required fields exist with defaults
          return Response.json({
            interactions: parsed.interactions || [],
            foodWarnings: parsed.foodWarnings || [],
            drugDetails: parsed.drugDetails || [],
            safeCount: parsed.safeCount ?? 0,
            totalChecked: parsed.totalChecked ?? 0,
            source: 'gemini',
          });
        }
      } catch {
        // Fall through to local
      }
    }

    // Fallback: local drug database
    const result = checkInteractionsLocally(medications);
    return Response.json(result);

  } catch (error) {
    console.error('Drug interaction error:', error);
    try {
      const body = await request.clone().json();
      return Response.json(checkInteractionsLocally(body.medications || []));
    } catch {
      return Response.json({ interactions: [], foodWarnings: [], drugDetails: [], safeCount: 0, totalChecked: 0 });
    }
  }
}
