/**
 * Local drug interaction & info database.
 * Used as fallback when no Gemini API key is available.
 */

// Normalize drug names for matching
export function normalizeDrug(name) {
  return name.toLowerCase().trim()
    .replace(/[^a-z0-9]/g, '')
    // common brand → generic mappings
    .replace(/^saridon$/, 'paracetamol')
    .replace(/^tylenol$/, 'paracetamol')
    .replace(/^crocin$/, 'paracetamol')
    .replace(/^dolo$/, 'paracetamol')
    .replace(/^calpol$/, 'paracetamol')
    .replace(/^advil$/, 'ibuprofen')
    .replace(/^brufen$/, 'ibuprofen')
    .replace(/^nurofen$/, 'ibuprofen')
    .replace(/^coumadin$/, 'warfarin')
    .replace(/^glucophage$/, 'metformin')
    .replace(/^lipitor$/, 'atorvastatin')
    .replace(/^zocor$/, 'simvastatin')
    .replace(/^prinivil$/, 'lisinopril')
    .replace(/^zestril$/, 'lisinopril')
    .replace(/^lopressor$/, 'metoprolol')
    .replace(/^norvasc$/, 'amlodipine')
    .replace(/^prozac$/, 'fluoxetine')
    .replace(/^zoloft$/, 'sertraline')
    .replace(/^xanax$/, 'alprazolam')
    .replace(/^valium$/, 'diazepam')
    .replace(/^omez$/, 'omeprazole')
    .replace(/^prilosec$/, 'omeprazole')
    .replace(/^nexium$/, 'esomeprazole')
    .replace(/^augmentin$/, 'amoxicillin')
    .replace(/^cipro$/, 'ciprofloxacin')
    .replace(/^azithral$/, 'azithromycin')
    .replace(/^zithromax$/, 'azithromycin');
}

// Drug-specific info
const DRUG_INFO = {
  paracetamol: {
    displayName: 'Paracetamol (Acetaminophen)',
    foodWarnings: [
      { food: 'Alcohol', reason: 'Combining paracetamol with alcohol significantly increases risk of liver damage, even at normal doses.' },
    ],
    sideEffects: 'Generally safe at recommended doses. Overdose can cause severe liver damage.',
    maxDose: '1g per dose, max 4g per day',
  },
  ibuprofen: {
    displayName: 'Ibuprofen (NSAID)',
    foodWarnings: [
      { food: 'Alcohol', reason: 'Increases risk of stomach bleeding and gastrointestinal ulcers.' },
      { food: 'Blood thinners (even OTC)', reason: 'Can enhance anticoagulant effects, increasing bleeding risk.' },
    ],
    sideEffects: 'Stomach upset, ulcers, kidney strain with long-term use. Avoid if you have kidney disease or peptic ulcers.',
    maxDose: '400mg per dose, max 1200mg per day (OTC)',
  },
  aspirin: {
    displayName: 'Aspirin (Acetylsalicylic Acid)',
    foodWarnings: [
      { food: 'Alcohol', reason: 'Increases risk of gastrointestinal bleeding.' },
      { food: 'Vitamin E supplements', reason: 'Combined anticoagulant effect increases bleeding risk.' },
    ],
    sideEffects: 'Stomach irritation, tinnitus at high doses. Blood-thinning effect persists for days.',
    maxDose: '325-650mg per dose (pain relief). Low-dose 75-100mg for cardiac protection.',
  },
  warfarin: {
    displayName: 'Warfarin (Anticoagulant)',
    foodWarnings: [
      { food: 'Leafy greens (spinach, kale, broccoli)', reason: 'High vitamin K content reduces warfarin\'s anticoagulant effectiveness.' },
      { food: 'Grapefruit', reason: 'Can increase warfarin levels in blood, raising bleeding risk.' },
      { food: 'Alcohol', reason: 'Unpredictably alters warfarin metabolism, increasing bleeding risk.' },
      { food: 'Cranberry juice', reason: 'May enhance anticoagulant effect and increase bleeding risk.' },
    ],
    sideEffects: 'Bleeding risk. Requires regular INR monitoring. Many drug interactions.',
    maxDose: 'Individualized — requires lab monitoring (INR target 2.0–3.0 for most conditions)',
  },
  metformin: {
    displayName: 'Metformin (Antidiabetic)',
    foodWarnings: [
      { food: 'Alcohol', reason: 'Risk of lactic acidosis — a rare but serious complication.' },
    ],
    sideEffects: 'GI upset (nausea, diarrhea) especially when starting. Take with food to reduce stomach upset.',
    maxDose: '500–1000mg twice daily with meals',
  },
  omeprazole: {
    displayName: 'Omeprazole (Proton Pump Inhibitor)',
    foodWarnings: [
      { food: 'Take on empty stomach', reason: 'Effectiveness is reduced if taken with food. Take 30–60 minutes before meals.' },
    ],
    sideEffects: 'Headache, nausea. Long-term use may reduce magnesium and B12 absorption.',
    maxDose: '20–40mg once daily before breakfast',
  },
  atorvastatin: {
    displayName: 'Atorvastatin (Statin)',
    foodWarnings: [
      { food: 'Grapefruit / Grapefruit juice', reason: 'Inhibits the enzyme that breaks down atorvastatin, causing dangerously high blood levels and muscle damage risk.' },
      { food: 'Large amounts of alcohol', reason: 'Increases risk of liver damage.' },
    ],
    sideEffects: 'Muscle pain (myalgia), liver enzyme elevation. Report unexplained muscle pain immediately.',
    maxDose: '10–80mg once daily (evening preferred)',
  },
  lisinopril: {
    displayName: 'Lisinopril (ACE Inhibitor)',
    foodWarnings: [
      { food: 'High-potassium foods (bananas, oranges, potatoes)', reason: 'ACE inhibitors increase potassium retention — excess potassium can cause dangerous heart rhythm problems.' },
      { food: 'Salt substitutes (contain potassium chloride)', reason: 'Same potassium retention risk.' },
    ],
    sideEffects: 'Dry cough (very common), dizziness, elevated potassium. Do not take if pregnant.',
    maxDose: '5–40mg once daily',
  },
  amlodipine: {
    displayName: 'Amlodipine (Calcium Channel Blocker)',
    foodWarnings: [
      { food: 'Grapefruit', reason: 'Can increase amlodipine blood levels, causing excessive blood pressure lowering.' },
    ],
    sideEffects: 'Ankle swelling, flushing, headache. Generally well-tolerated.',
    maxDose: '5–10mg once daily',
  },
  metoprolol: {
    displayName: 'Metoprolol (Beta Blocker)',
    foodWarnings: [
      { food: 'Take with food', reason: 'Food increases bioavailability of metoprolol tartrate by 40%.' },
    ],
    sideEffects: 'Fatigue, cold extremities, bradycardia. Do not stop suddenly — taper under doctor supervision.',
    maxDose: '25–200mg daily (varies by indication)',
  },
  fluoxetine: {
    displayName: 'Fluoxetine / Prozac (SSRI Antidepressant)',
    foodWarnings: [
      { food: 'Alcohol', reason: 'Alcohol worsens depression and may interact with CNS effects of fluoxetine.' },
      { food: 'St. John\'s Wort', reason: 'Serious risk of serotonin syndrome — a life-threatening condition.' },
    ],
    sideEffects: 'Nausea, insomnia, sexual dysfunction, dry mouth. May take 4–6 weeks for full effect.',
    maxDose: '20–60mg once daily (morning)',
  },
  azithromycin: {
    displayName: 'Azithromycin (Antibiotic)',
    foodWarnings: [
      { food: 'Antacids containing aluminum or magnesium', reason: 'Reduce azithromycin absorption — take at least 2 hours apart.' },
    ],
    sideEffects: 'GI upset, diarrhea, QT prolongation (heart rhythm concern with certain other drugs).',
    maxDose: '500mg on day 1, then 250mg daily for 4 days (typical 5-day course)',
  },
  ciprofloxacin: {
    displayName: 'Ciprofloxacin (Antibiotic)',
    foodWarnings: [
      { food: 'Dairy products, calcium-fortified foods', reason: 'Significantly reduce ciprofloxacin absorption — take 2 hours before or 6 hours after.' },
      { food: 'Caffeine', reason: 'Ciprofloxacin inhibits caffeine metabolism, increasing caffeine effects and jitteriness.' },
    ],
    sideEffects: 'GI upset, tendon damage risk (especially in elderly or on steroids), photosensitivity.',
    maxDose: '250–750mg twice daily (depends on infection type)',
  },
};

// Pairwise interaction rules
const INTERACTION_RULES = [
  {
    drugs: ['aspirin', 'warfarin'],
    severity: 'major',
    description: 'Combining Aspirin and Warfarin significantly increases your risk of serious bleeding, including internal bleeding and brain hemorrhage. Both are blood thinners that work through different mechanisms.',
    recommendation: 'Consult your doctor before taking these together. If prescribed together, watch closely for unusual bruising, blood in urine/stool, or prolonged bleeding from cuts.',
  },
  {
    drugs: ['aspirin', 'ibuprofen'],
    severity: 'moderate',
    description: 'Taking Aspirin and Ibuprofen together can reduce the heart-protective effect of low-dose Aspirin and increases the risk of stomach bleeding. Both irritate the stomach lining.',
    recommendation: 'If using low-dose Aspirin for heart protection, take Aspirin at least 30 minutes before Ibuprofen, or use Paracetamol for pain instead.',
  },
  {
    drugs: ['ibuprofen', 'warfarin'],
    severity: 'major',
    description: 'Ibuprofen (an NSAID) significantly increases the anticoagulant effect of Warfarin, raising the risk of serious bleeding. NSAIDs also irritate the stomach, compounding the risk.',
    recommendation: 'Avoid this combination. Use Paracetamol for pain relief instead. Inform your doctor immediately.',
  },
  {
    drugs: ['paracetamol', 'warfarin'],
    severity: 'moderate',
    description: 'Regular high-dose Paracetamol can enhance Warfarin\'s anticoagulant effect, increasing bleeding risk. Occasional standard doses are generally safe.',
    recommendation: 'Limit Paracetamol use to less than 2g/day if on Warfarin. Avoid regular use without doctor guidance. Monitor INR more frequently.',
  },
  {
    drugs: ['metformin', 'ibuprofen'],
    severity: 'moderate',
    description: 'NSAIDs like Ibuprofen can reduce kidney blood flow, which impairs Metformin elimination, potentially increasing Metformin levels and risk of lactic acidosis.',
    recommendation: 'Avoid prolonged NSAID use with Metformin. Use Paracetamol when possible. Stay well-hydrated.',
  },
  {
    drugs: ['atorvastatin', 'amlodipine'],
    severity: 'minor',
    description: 'Amlodipine can slightly increase Atorvastatin blood levels, but this combination is commonly prescribed and generally well-tolerated.',
    recommendation: 'No action usually required. Be aware of increased muscle pain risk. Report any unexplained muscle aches to your doctor.',
  },
  {
    drugs: ['lisinopril', 'ibuprofen'],
    severity: 'moderate',
    description: 'NSAIDs like Ibuprofen can reduce the blood pressure-lowering effect of Lisinopril and may cause kidney problems, especially in elderly patients.',
    recommendation: 'Avoid regular NSAID use if on Lisinopril. Use Paracetamol for pain. Monitor blood pressure and kidney function.',
  },
  {
    drugs: ['lisinopril', 'metoprolol'],
    severity: 'minor',
    description: 'This is a common and often intentional combination for heart failure and hypertension management. Both lower blood pressure, which may cause dizziness when standing.',
    recommendation: 'Rise slowly from sitting/lying positions to avoid dizziness. Monitor blood pressure regularly.',
  },
  {
    drugs: ['fluoxetine', 'warfarin'],
    severity: 'moderate',
    description: 'Fluoxetine inhibits enzymes that break down Warfarin, potentially increasing Warfarin levels and bleeding risk.',
    recommendation: 'Monitor INR more frequently when starting or stopping Fluoxetine. Report unusual bruising to your doctor.',
  },
  {
    drugs: ['omeprazole', 'metformin'],
    severity: 'minor',
    description: 'Long-term Omeprazole use may slightly reduce Metformin absorption. This combination is very commonly used together and is generally safe.',
    recommendation: 'Usually no action required. Monitor blood glucose as usual.',
  },
  {
    drugs: ['azithromycin', 'warfarin'],
    severity: 'moderate',
    description: 'Azithromycin can enhance the anticoagulant effect of Warfarin, increasing bleeding risk. The effect may last for several days after finishing the antibiotic course.',
    recommendation: 'Monitor INR closely during and after Azithromycin course. Watch for unusual bruising or bleeding.',
  },
  {
    drugs: ['ciprofloxacin', 'metformin'],
    severity: 'minor',
    description: 'Ciprofloxacin may cause blood sugar changes (both increases and decreases), which can complicate Metformin management in diabetics.',
    recommendation: 'Monitor blood glucose closely while taking Ciprofloxacin. Adjust Metformin timing if needed and consult your doctor.',
  },
  {
    drugs: ['aspirin', 'metformin'],
    severity: 'minor',
    description: 'Low-dose Aspirin is commonly used in diabetic patients on Metformin. High-dose Aspirin may mask hypoglycemia symptoms.',
    recommendation: 'Generally safe at low doses. Monitor blood glucose as usual. Avoid high-dose Aspirin without medical advice.',
  },
];

/**
 * Check interactions between a list of drug names.
 * Returns structured interaction and food warning data.
 */
export function checkInteractionsLocally(medications) {
  const normalized = medications.map(normalizeDrug);
  const displayNames = {};
  medications.forEach((med, i) => {
    displayNames[normalized[i]] = med;
  });

  const interactions = [];
  const foodWarnings = [];
  const checkedPairs = new Set();

  // Check pairwise interactions
  for (let i = 0; i < normalized.length; i++) {
    for (let j = i + 1; j < normalized.length; j++) {
      const a = normalized[i];
      const b = normalized[j];
      const pairKey = [a, b].sort().join('+');
      if (checkedPairs.has(pairKey)) continue;
      checkedPairs.add(pairKey);

      const rule = INTERACTION_RULES.find(
        (r) => r.drugs.includes(a) && r.drugs.includes(b)
      );

      if (rule) {
        interactions.push({
          drug1: displayNames[a] || medications[i],
          drug2: displayNames[b] || medications[j],
          severity: rule.severity,
          description: rule.description,
          recommendation: rule.recommendation,
        });
      }
    }
  }

  // Collect food warnings for all drugs
  for (let i = 0; i < normalized.length; i++) {
    const key = normalized[i];
    const info = DRUG_INFO[key];
    if (info?.foodWarnings) {
      info.foodWarnings.forEach((fw) => {
        foodWarnings.push({
          drug: displayNames[key] || medications[i],
          food: fw.food,
          reason: fw.reason,
        });
      });
    }
  }

  // Build general drug info for single drugs
  const drugDetails = normalized.map((key, i) => {
    const info = DRUG_INFO[key];
    return {
      name: displayNames[key] || medications[i],
      displayName: info?.displayName || medications[i],
      sideEffects: info?.sideEffects || 'Information not available for this medication in our local database. Consult your pharmacist.',
      maxDose: info?.maxDose || 'Follow your doctor\'s or package instructions.',
      known: !!info,
    };
  });

  const totalPairs = (normalized.length * (normalized.length - 1)) / 2;
  const safeCount = totalPairs - interactions.filter(i => i.severity !== 'minor').length;

  return {
    interactions,
    foodWarnings,
    drugDetails,
    safeCount: Math.max(0, safeCount),
    totalChecked: totalPairs,
    source: 'local',
  };
}
