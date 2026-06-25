import { generateContent } from '@/lib/gemini';

function parseReportLocally(text) {
  const lines = text.split('\n').filter(l => l.trim());
  const abnormal = [];
  const normal = [];

  lines.forEach(line => {
    const low = line.toLowerCase();
    const isAbnormal = low.includes('low') || low.includes('high') || low.includes('abnormal') ||
      low.includes('↑') || low.includes('↓') || low.includes('flag') || low.includes('out of range');

    const match = line.match(/([A-Za-z\s/]+)[:\s]+([0-9.]+\s*[a-zA-Z/µ%³⁶]*)\s*(?:\(ref[:\s]*([^)]+)\))?/i);
    if (match) {
      const name = match[1].trim();
      const value = match[2].trim();
      const reference = match[3]?.trim() || 'See lab reference range';

      if (isAbnormal) {
        const isHigh = low.includes('high') || low.includes('↑') || low.includes('above');
        abnormal.push({
          name,
          value,
          reference,
          status: isHigh ? 'high' : 'low',
          explanation: `Your ${name} level is ${isHigh ? 'above' : 'below'} the normal range. Please discuss this result with your doctor for proper interpretation and any necessary follow-up.`,
        });
      } else if (name.length > 2) {
        normal.push({ name, value, reference });
      }
    }
  });

  const hasAbnormal = abnormal.length > 0;
  return {
    summary: hasAbnormal
      ? `Your report contains ${abnormal.length} value${abnormal.length > 1 ? 's' : ''} outside the normal range that your doctor should review.`
      : 'Your report values appear to be within normal ranges based on basic parsing. Please have your doctor review for proper interpretation.',
    overallAssessment: hasAbnormal ? 'Requires Attention' : 'Mostly Normal',
    abnormal,
    normal: normal.slice(0, 10),
    questionsForDoctor: [
      'What do my results mean for my overall health?',
      hasAbnormal ? 'What is causing the out-of-range values?' : 'Is there anything I should monitor going forward?',
      'Do I need any follow-up tests?',
      'Should I make any lifestyle changes based on these results?',
    ],
    source: 'local',
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { text, fileData } = body;

    if (!text?.trim() && !fileData) {
      return Response.json({ error: 'Please provide report text or a file' }, { status: 400 });
    }

    const prompt = `You are a medical report interpreter. Analyze this medical report and explain it in plain English a patient can understand.
${text ? `\nMedical Report Text:\n${text}\n` : ''}
Return ONLY valid JSON:
{
  "summary": "1-2 sentence plain English summary of the overall report",
  "overallAssessment": "Normal | Mostly Normal | Requires Attention | Urgent Review",
  "abnormal": [
    {
      "name": "Test name",
      "value": "Patient's value with units",
      "reference": "Normal range",
      "status": "high | low",
      "explanation": "Plain English explanation of what this means and why it matters for the patient"
    }
  ],
  "normal": [
    {
      "name": "Test name",
      "value": "Patient's value",
      "reference": "Normal range"
    }
  ],
  "questionsForDoctor": ["Question 1", "Question 2", "Question 3", "Question 4"]
}

Use simple, reassuring language. Avoid medical jargon. Be accurate.`;

    const responseText = await generateContent(prompt, true, fileData);

    if (responseText) {
      try {
        const parsed = JSON.parse(responseText);
        return Response.json({ ...parsed, source: 'gemini' });
      } catch {
        // Fall through
      }
    }

    // Fallback: local parser
    let localText = text || '';

    // If there is no AI, and the user uploaded a file...
    if (!localText && fileData) {
      if (fileData.mimeType === 'application/pdf') {
        try {
          const pdfParse = require('pdf-parse');
          const buffer = Buffer.from(fileData.data, 'base64');
          const pdfData = await pdfParse(buffer);
          localText = pdfData.text;
        } catch (e) {
          console.error('PDF local parse error:', e);
          return Response.json({ error: 'Failed to parse PDF locally. Please try pasting the text instead.' }, { status: 422 });
        }
      } else {
        return Response.json({ error: 'AI analysis is required to process images. Please paste text instead.' }, { status: 422 });
      }
    }

    return Response.json(parseReportLocally(localText));

  } catch (error) {
    console.error('Report decode error:', error);
    try {
      const body = await request.clone().json();
      return Response.json(parseReportLocally(body.text || ''));
    } catch {
      return Response.json({ error: 'Failed to decode report' }, { status: 500 });
    }
  }
}
