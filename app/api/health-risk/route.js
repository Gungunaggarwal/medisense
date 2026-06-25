import { generateContent } from '@/lib/gemini';

function calculateRiskLocally(profile) {
  const { age, weight, height, smoking, exercise, diet, familyHistory = [], systolic, diastolic, glucose } = profile;

  const bmi = weight && height ? parseFloat((weight / ((height / 100) ** 2)).toFixed(1)) : null;
  const ageN = parseFloat(age) || 35;
  const systolicN = parseFloat(systolic) || 0;
  const diastolicN = parseFloat(diastolic) || 0;
  const glucoseN = parseFloat(glucose) || 0;

  // BMI category
  let bmiCategory = 'Normal';
  if (bmi) {
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';
  }

  // Base risk scores (0-100)
  let diabetes = 10;
  let hypertension = 10;
  let heartDisease = 10;
  let obesity = 10;

  // Age factor
  const ageFactor = Math.max(0, (ageN - 25) * 0.8);
  diabetes += ageFactor * 0.5;
  hypertension += ageFactor * 0.7;
  heartDisease += ageFactor * 0.8;

  // BMI factor
  if (bmi) {
    if (bmi >= 30) { obesity += 40; diabetes += 20; heartDisease += 15; hypertension += 15; }
    else if (bmi >= 25) { obesity += 20; diabetes += 10; heartDisease += 5; hypertension += 5; }
    else if (bmi < 18.5) { obesity += 5; }
  }

  // Smoking
  if (smoking) { heartDisease += 20; hypertension += 10; diabetes += 5; }

  // Exercise
  if (exercise === 'None') { diabetes += 15; heartDisease += 15; obesity += 15; hypertension += 10; }
  else if (exercise?.includes('Light')) { diabetes += 8; heartDisease += 8; obesity += 8; }
  else if (exercise?.includes('Moderate')) { /* minimal increase */ }
  else if (exercise?.includes('Active')) { diabetes -= 5; heartDisease -= 5; obesity -= 5; hypertension -= 5; }

  // Diet
  if (diet === 'Poor') { diabetes += 15; heartDisease += 10; obesity += 10; }
  else if (diet === 'Average') { diabetes += 5; heartDisease += 5; obesity += 5; }
  else if (diet === 'Excellent') { diabetes -= 5; heartDisease -= 5; }

  // Family history
  if (familyHistory.includes('Diabetes')) diabetes += 20;
  if (familyHistory.includes('Heart Disease')) heartDisease += 20;
  if (familyHistory.includes('Hypertension')) hypertension += 15;
  if (familyHistory.includes('Obesity')) obesity += 10;
  if (familyHistory.includes('Stroke')) heartDisease += 10;

  // Blood pressure
  if (systolicN >= 140 || diastolicN >= 90) hypertension += 25;
  else if (systolicN >= 130 || diastolicN >= 80) hypertension += 15;

  // Glucose
  if (glucoseN >= 126) diabetes += 30;
  else if (glucoseN >= 100) diabetes += 15;

  // Clamp to 0-95
  const clamp = (v) => Math.min(95, Math.max(0, Math.round(v)));

  const scores = {
    diabetes: clamp(diabetes),
    hypertension: clamp(hypertension),
    heartDisease: clamp(heartDisease),
    obesity: clamp(obesity),
  };

  // Build recommendations
  const recommendations = [];

  if (scores.diabetes > 40 || scores.obesity > 40) {
    recommendations.push({
      priority: scores.diabetes > 60 ? 'high' : 'medium',
      area: 'Blood Sugar & Weight',
      action: 'Reduce sugar and refined carbohydrate intake. Aim for 150 minutes of moderate exercise per week. A 5-10% weight reduction significantly lowers diabetes risk.',
    });
  }

  if (scores.heartDisease > 40 || smoking) {
    recommendations.push({
      priority: smoking || scores.heartDisease > 60 ? 'high' : 'medium',
      area: smoking ? 'Quit Smoking' : 'Heart Health',
      action: smoking
        ? 'Smoking is the single most modifiable risk factor for heart disease. Quitting within 1 year reduces heart attack risk by 50%.'
        : 'Follow a heart-healthy diet rich in omega-3 fatty acids (fish, nuts), leafy greens, and whole grains. Limit saturated fats and processed foods.',
    });
  }

  if (scores.hypertension > 40 || systolicN >= 130) {
    recommendations.push({
      priority: systolicN >= 140 ? 'high' : 'medium',
      area: 'Blood Pressure',
      action: 'Reduce sodium intake to under 2,300mg/day. Regular aerobic exercise, limiting alcohol, and managing stress all help lower blood pressure significantly.',
    });
  }

  if (exercise === 'None' || exercise?.includes('Light')) {
    recommendations.push({
      priority: 'medium',
      area: 'Physical Activity',
      action: 'Aim for at least 30 minutes of moderate activity (brisk walking, cycling) 5 days per week. Even starting with 10-minute walks has measurable health benefits.',
    });
  }

  if (diet === 'Poor' || diet === 'Average') {
    recommendations.push({
      priority: 'low',
      area: 'Diet',
      action: 'Increase fruits, vegetables, and whole grains. Reduce processed foods, added sugars, and trans fats. The Mediterranean diet pattern is linked to significantly lower cardiovascular risk.',
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      priority: 'low',
      area: 'Maintain Your Healthy Habits',
      action: 'Your current lifestyle appears to support good health. Keep up your exercise routine, balanced diet, and regular health check-ups.',
    });
  }

  const maxScore = Math.max(...Object.values(scores));
  const overallRisk = maxScore >= 65 ? 'high' : maxScore >= 30 ? 'moderate' : 'low';

  return { scores, bmi, bmiCategory, recommendations, overallRisk, source: 'local' };
}

export async function POST(request) {
  try {
    const { profile } = await request.json();
    if (!profile) return Response.json({ error: 'Profile required' }, { status: 400 });

    const { age, weight, height, smoking, exercise, diet, familyHistory, systolic, diastolic, glucose } = profile;
    const bmi = weight && height ? (weight / ((height / 100) ** 2)).toFixed(1) : null;

    const prompt = `You are a health risk assessment AI. Based on this patient profile, calculate health risk scores (0-100).

Patient Profile:
- Age: ${age || 'Not provided'} years
- Weight: ${weight || 'Not provided'} kg, Height: ${height || 'Not provided'} cm, BMI: ${bmi || 'Not calculated'}
- Smoking: ${smoking ? 'Yes' : 'No'}
- Exercise: ${exercise || 'Sedentary'}
- Diet quality: ${diet || 'Average'}
- Family history: ${familyHistory?.join(', ') || 'None'}
- Blood pressure: ${systolic || '--'}/${diastolic || '--'} mmHg
- Fasting glucose: ${glucose || 'Not provided'} mg/dL

Return ONLY valid JSON:
{
  "scores": {
    "diabetes": <0-100>,
    "hypertension": <0-100>,
    "heartDisease": <0-100>,
    "obesity": <0-100>
  },
  "bmi": ${bmi || null},
  "bmiCategory": "Underweight | Normal | Overweight | Obese",
  "recommendations": [
    { "priority": "high | medium | low", "area": "Area", "action": "Specific actionable advice" }
  ],
  "overallRisk": "low | moderate | high"
}
Scores: 0-29=low, 30-64=moderate, 65-100=high risk.`;

    const text = await generateContent(prompt, true);

    if (text) {
      try {
        const parsed = JSON.parse(text);
        return Response.json({ ...parsed, source: 'gemini' });
      } catch { /* fall through */ }
    }

    return Response.json(calculateRiskLocally(profile));

  } catch (error) {
    console.error('Health risk error:', error);
    try {
      const body = await request.clone().json();
      return Response.json(calculateRiskLocally(body.profile || {}));
    } catch {
      return Response.json({ error: 'Failed to calculate risk' }, { status: 500 });
    }
  }
}
