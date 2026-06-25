'use client';

import { useState, useEffect } from 'react';
import { RiskGauge } from '@/components/RiskGauge';
import { getHealthProfile, saveHealthProfile } from '@/lib/storage';

const EXERCISE_OPTIONS = ['None', 'Light (1-2x/week)', 'Moderate (3-4x/week)', 'Active (5+/week)'];
const DIET_OPTIONS = ['Poor', 'Average', 'Good', 'Excellent'];
const FAMILY_CONDITIONS = ['Diabetes', 'Heart Disease', 'Hypertension', 'Cancer', 'Stroke', 'Obesity'];

const PRIORITY_CONFIG = {
  high: { bg: 'bg-red-500/10', border: 'border-red-500/20', badge: 'bg-red-500/20 text-red-400', dot: 'bg-red-400' },
  medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-400', dot: 'bg-amber-400' },
  low: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', badge: 'bg-blue-500/20 text-blue-400', dot: 'bg-blue-400' },
};

function BMIBadge({ bmi, category }) {
  const colors = {
    Underweight: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    Normal: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Overweight: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Obese: 'text-red-400 bg-red-500/10 border-red-500/20',
  };
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-500 ${colors[category] || colors['Normal']}`}>
      <span>BMI: {bmi}</span>
      <span>·</span>
      <span>{category}</span>
    </div>
  );
}

export default function HealthProfilePage() {
  const [profile, setProfile] = useState({
    age: '', weight: '', height: '', smoking: false, exercise: 'None', diet: 'Average',
    familyHistory: [], systolic: '', diastolic: '', glucose: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = getHealthProfile();
    if (stored) setProfile(stored);
  }, []);

  const update = (key, val) => setProfile((p) => ({ ...p, [key]: val }));

  const toggleFamily = (condition) => {
    setProfile((p) => ({
      ...p,
      familyHistory: p.familyHistory.includes(condition)
        ? p.familyHistory.filter((c) => c !== condition)
        : [...p.familyHistory, condition],
    }));
  };

  const handleSave = () => {
    saveHealthProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAssess = async () => {
    saveHealthProfile(profile);
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/health-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      console.error('Risk assessment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020409]">
      {/* Header */}
      <div className="bg-[#0b1629] border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-700 text-[#f0f4ff]">Health Profile</h1>
            <p className="text-sm text-[rgba(240,244,255,0.4)] mt-0.5">Personalized risk assessment based on your health data</p>
          </div>
          <button
            onClick={handleSave}
            className="text-sm border border-[rgba(255,255,255,0.06)] text-[rgba(240,244,255,0.6)] hover:bg-[#020409] px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
          >
            {saved ? (
              <><svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg><span className="text-emerald-600">Saved!</span></>
            ) : (
              <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>Save Profile</>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Form */}
          <div className="space-y-4">
            {/* Basic info */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-4">Basic Information</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Age', key: 'age', placeholder: 'Years', type: 'number' },
                  { label: 'Weight', key: 'weight', placeholder: 'kg', type: 'number' },
                  { label: 'Height', key: 'height', placeholder: 'cm', type: 'number' },
                ].map(({ label, key, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs text-[rgba(240,244,255,0.4)] mb-1">{label}</label>
                    <input
                      type={type}
                      value={profile[key]}
                      onChange={(e) => update(key, e.target.value)}
                      placeholder={placeholder}
                      id={`profile-${key}`}
                      className="w-full border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Vitals */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-4">Vitals (Optional)</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Systolic BP', key: 'systolic', placeholder: 'mmHg' },
                  { label: 'Diastolic BP', key: 'diastolic', placeholder: 'mmHg' },
                  { label: 'Fasting Glucose', key: 'glucose', placeholder: 'mg/dL' },
                ].map(({ label, key, placeholder }) => (
                  <div key={key}>
                    <label className="block text-xs text-[rgba(240,244,255,0.4)] mb-1">{label}</label>
                    <input
                      type="number"
                      value={profile[key]}
                      onChange={(e) => update(key, e.target.value)}
                      placeholder={placeholder}
                      id={`profile-${key}`}
                      className="w-full border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Lifestyle */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-4">Lifestyle</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-[rgba(240,244,255,0.4)] mb-1.5">Exercise Frequency</label>
                  <div className="flex flex-wrap gap-2">
                    {EXERCISE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => update('exercise', opt)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${profile.exercise === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-[#0b1629] text-[rgba(240,244,255,0.6)] border-[rgba(255,255,255,0.06)] hover:border-blue-300'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[rgba(240,244,255,0.4)] mb-1.5">Diet Quality</label>
                  <div className="flex gap-2">
                    {DIET_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => update('diet', opt)}
                        className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${profile.diet === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-[#0b1629] text-[rgba(240,244,255,0.6)] border-[rgba(255,255,255,0.06)] hover:border-blue-300'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => update('smoking', !profile.smoking)}
                    className={`relative w-10 h-6 rounded-full transition-colors ${profile.smoking ? 'bg-red-500/100' : 'bg-slate-800'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-[#0b1629] shadow transition-transform ${profile.smoking ? 'translate-x-4' : ''}`} />
                  </button>
                  <span className="text-sm text-[rgba(240,244,255,0.8)]">Smoker / Tobacco user</span>
                </div>
              </div>
            </div>

            {/* Family History */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Family Medical History</h2>
              <div className="flex flex-wrap gap-2">
                {FAMILY_CONDITIONS.map((cond) => (
                  <button
                    key={cond}
                    onClick={() => toggleFamily(cond)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${profile.familyHistory.includes(cond) ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-[#0b1629] text-[rgba(240,244,255,0.6)] border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)]'}`}
                  >
                    {profile.familyHistory.includes(cond) ? '✓ ' : ''}{cond}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAssess}
              disabled={loading}
              id="assess-risk-btn"
              className="w-full bg-blue-600 text-white text-sm font-500 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Analyzing your profile...</>
              ) : (
                <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>Generate Risk Assessment</>
              )}
            </button>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {!result && !loading && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-center text-[rgba(240,244,255,0.3)]">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p className="text-sm">Fill in your health profile and click</p>
                <p className="text-sm font-500">"Generate Risk Assessment"</p>
              </div>
            )}

            {loading && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-center">
                <svg className="w-8 h-8 mx-auto animate-spin text-blue-600 mb-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                <p className="text-sm text-[rgba(240,244,255,0.4)]">Analyzing your health profile...</p>
              </div>
            )}

            {result && (
              <div className="space-y-4 fade-in">
                {/* BMI */}
                {result.bmi && (
                  <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                    <p className="text-xs font-600 text-[rgba(240,244,255,0.4)] mb-2">Body Mass Index</p>
                    <BMIBadge bmi={result.bmi} category={result.bmiCategory} />
                  </div>
                )}

                {/* Risk gauges */}
                <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                  <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-4">Risk Scores</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <RiskGauge label="Diabetes" score={result.scores?.diabetes || 0} />
                    <RiskGauge label="Hypertension" score={result.scores?.hypertension || 0} />
                    <RiskGauge label="Heart Disease" score={result.scores?.heartDisease || 0} />
                    <RiskGauge label="Obesity" score={result.scores?.obesity || 0} />
                  </div>
                </div>

                {/* Recommendations */}
                {result.recommendations?.length > 0 && (
                  <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                    <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Personalized Action Plan</h2>
                    <div className="space-y-3">
                      {result.recommendations.map((rec, i) => {
                        const c = PRIORITY_CONFIG[rec.priority] || PRIORITY_CONFIG.medium;
                        return (
                          <div key={i} className={`border rounded-lg p-4 ${c.bg} ${c.border}`}>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                              <span className="text-xs font-600 text-[rgba(240,244,255,0.8)]">{rec.area}</span>
                              <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-500 capitalize ${c.badge}`}>{rec.priority} priority</span>
                            </div>
                            <p className="text-xs text-[rgba(240,244,255,0.6)] leading-relaxed">{rec.action}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="text-xs text-[rgba(240,244,255,0.3)] text-center">⚠️ Risk scores are estimates based on population data. Consult a doctor for a proper medical evaluation.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
