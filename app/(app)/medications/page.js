'use client';

import { useState, useEffect } from 'react';
import { getMedications, saveMedications } from '@/lib/storage';
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholders-and-vanish-input';
import { Button } from '@/components/ui/moving-border';

const SEVERITY_CONFIG = {
  major: { bg: 'bg-red-500/10', border: 'border-red-500/20', badge: 'bg-red-500/20 text-red-400', label: 'Major' },
  moderate: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-400', label: 'Moderate' },
  minor: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', badge: 'bg-blue-500/20 text-blue-400', label: 'Minor' },
};

export default function MedicationsPage() {
  const [medications, setMedications] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setMedications(getMedications());
  }, []);

  const addMedication = () => {
    const name = input.trim();
    if (!name) return;
    if (medications.map(m => m.toLowerCase()).includes(name.toLowerCase())) {
      setError('This medication is already in your list.');
      return;
    }
    const updated = [...medications, name];
    setMedications(updated);
    saveMedications(updated);
    setInput('');
    setError('');
    setResult(null);
  };

  const removeMedication = (name) => {
    const updated = medications.filter((m) => m !== name);
    setMedications(updated);
    saveMedications(updated);
    setResult(null);
  };

  const checkInteractions = async () => {
    if (medications.length < 1) { setError('Add at least one medication.'); return; }
    setLoading(true);
    setResult(null);
    setError('');

    try {
      const res = await fetch('/api/drug-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medications }),
      });
      if (!res.ok) throw new Error('Server error');
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError('Failed to check interactions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020409]">
      {/* Header */}
      <div className="bg-[#0b1629] border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-700 text-[#f0f4ff]">Medications</h1>
          <p className="text-sm text-[rgba(240,244,255,0.4)] mt-0.5">Track your medications and check for dangerous interactions</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">

        {/* Add medication */}
        <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
          <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Your Medications</h2>

          <div className="mb-3">
            <PlaceholdersAndVanishInput
              placeholders={[
                "Enter medication name (e.g. Saridon)",
                "Try: Metformin, Aspirin, Ibuprofen",
                "Search for Warfarin, Lisinopril...",
                "Add your prescribed medications here",
                "Type a drug name and press Enter",
              ]}
              value={input}
              onChange={(e) => { setInput(e.target.value); setError(''); }}
              onSubmit={(e) => {
                e.preventDefault();
                addMedication();
              }}
            />
          </div>

          {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

          {medications.length === 0 ? (
            <div className="text-center py-8 text-[rgba(240,244,255,0.3)]">
              <svg className="w-10 h-10 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <p className="text-sm">No medications added yet</p>
              <p className="text-xs mt-1">Try: Saridon, Metformin, Aspirin, Ibuprofen, Warfarin</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 mb-4">
              {medications.map((med) => (
                <div key={med} className="flex items-center gap-1.5 bg-[#020409] border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-1.5">
                  <span className="text-sm font-500 text-[rgba(240,244,255,0.8)]">{med}</span>
                  <button onClick={() => removeMedication(med)} className="text-[rgba(240,244,255,0.3)] hover:text-red-500 transition-colors ml-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {medications.length >= 1 && (
            <Button
              as="button"
              onClick={checkInteractions}
              disabled={loading}
              animating={loading}
              id="check-interactions-btn"
              borderRadius="0.5rem"
              containerClassName="w-full h-12"
              className="w-full bg-blue-600 text-white text-sm font-500 py-2.5 hover:bg-blue-700 disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
              borderClassName="bg-[radial-gradient(#93c5fd_40%,transparent_60%)]"
              duration={2500}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing medications...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Check Interactions & Get Drug Info
                </>
              )}
            </Button>
          )}
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-4 fade-in">
            {/* Summary bar */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className={`text-lg font-700 ${result.interactions?.length > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {result.interactions?.length || 0}
                </span>
                <span className="text-sm text-[rgba(240,244,255,0.6)]">interaction{result.interactions?.length !== 1 ? 's' : ''} found</span>
              </div>
              <div className="w-px h-5 bg-slate-800" />
              <div className="flex items-center gap-2">
                <span className="text-lg font-700 text-slate-800">{result.foodWarnings?.length || 0}</span>
                <span className="text-sm text-[rgba(240,244,255,0.6)]">food warning{result.foodWarnings?.length !== 1 ? 's' : ''}</span>
              </div>
              {result.source === 'local' && (
                <span className="ml-auto text-xs text-[rgba(240,244,255,0.3)] bg-[#020409] border border-[rgba(255,255,255,0.06)] px-2 py-1 rounded-full">
                  Local database • Add Gemini API key for AI analysis
                </span>
              )}
              {result.interactions?.length === 0 && medications.length > 1 && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  No known interactions between these drugs
                </div>
              )}
            </div>

            {/* Drug details cards */}
            {result.drugDetails?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Medication Information</h2>
                <div className="space-y-3">
                  {result.drugDetails.map((drug, i) => (
                    <div key={i} className="border border-slate-100 rounded-lg p-4 bg-[#020409]/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-7 h-7 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-600 text-slate-800">{drug.name}</p>
                          {drug.displayName !== drug.name && (
                            <p className="text-xs text-[rgba(240,244,255,0.4)]">{drug.displayName}</p>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                        <div className="text-xs">
                          <p className="font-600 text-[rgba(240,244,255,0.6)] mb-0.5">Side Effects</p>
                          <p className="text-[rgba(240,244,255,0.6)] leading-relaxed">{drug.sideEffects}</p>
                        </div>
                        <div className="text-xs">
                          <p className="font-600 text-[rgba(240,244,255,0.6)] mb-0.5">Standard Dosing</p>
                          <p className="text-[rgba(240,244,255,0.6)] leading-relaxed">{drug.maxDose}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactions */}
            {result.interactions?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Drug Interactions</h2>
                <div className="space-y-3">
                  {result.interactions.map((interaction, i) => {
                    const c = SEVERITY_CONFIG[interaction.severity] || SEVERITY_CONFIG.moderate;
                    return (
                      <div key={i} className={`border rounded-lg p-4 ${c.bg} ${c.border}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-600 text-slate-800">
                            {interaction.drug1} + {interaction.drug2}
                          </span>
                          <span className={`text-xs font-600 px-2 py-0.5 rounded-full ${c.badge}`}>
                            {c.label}
                          </span>
                        </div>
                        <p className="text-xs text-[rgba(240,244,255,0.8)] leading-relaxed mb-2">{interaction.description}</p>
                        <p className="text-xs font-500 text-slate-800 bg-[#0b1629]/60 rounded px-2 py-1">
                          💡 {interaction.recommendation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Food warnings */}
            {result.foodWarnings?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Food & Lifestyle Warnings</h2>
                <div className="space-y-2">
                  {result.foodWarnings.map((w, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                      <span className="text-base flex-shrink-0">🚫</span>
                      <div>
                        <p className="text-xs font-600 text-slate-800">{w.drug}: Avoid {w.food}</p>
                        <p className="text-xs text-[rgba(240,244,255,0.6)] mt-0.5 leading-relaxed">{w.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.interactions?.length === 0 && result.foodWarnings?.length === 0 && result.drugDetails?.length === 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-center text-[rgba(240,244,255,0.4)]">
                <p className="text-sm">This medication is not yet in our local database.</p>
                <p className="text-xs mt-1 text-[rgba(240,244,255,0.3)]">Add a Gemini API key in .env.local for full AI-powered analysis of any medication.</p>
              </div>
            )}

            <p className="text-xs text-[rgba(240,244,255,0.3)] text-center">⚠️ Consult your pharmacist or doctor before making any medication changes.</p>
          </div>
        )}
      </div>
    </div>
  );
}
