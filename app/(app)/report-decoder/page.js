'use client';

import { useState, useRef } from 'react';
import { addReportDecoded } from '@/lib/storage';
import { FileUpload } from '@/components/ui/file-upload';
import { Button } from "@/components/ui/moving-border";

const SAMPLE_REPORT = `CBC Report:
WBC: 11.5 x10³/µL (Ref: 4.5-11.0)
RBC: 4.5 x10⁶/µL (Ref: 4.0-5.2)
Hemoglobin: 10.2 g/dL (Ref: 12.0-16.0) - LOW
Hematocrit: 38% (Ref: 37-47%)
Platelets: 250 x10³/µL (Ref: 150-400)`;

function AssessmentBadge({ assessment }) {
  const config = {
    'Normal': { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
    'Mostly Normal': { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400' },
    'Requires Attention': { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
    'Urgent Review': { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400' },
  };
  const c = config[assessment] || config['Mostly Normal'];
  return (
    <span className={`text-xs font-600 px-2.5 py-1 rounded-full border ${c.bg} ${c.border} ${c.text}`}>
      {assessment}
    </span>
  );
}

export default function ReportDecoderPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [showNormal, setShowNormal] = useState(false);
  const [fileData, setFileData] = useState(null);
  const fileRef = useRef(null);

  const processFile = async (file) => {
    if (!file) return;
    if (file.type === 'text/plain') {
      const content = await file.text();
      setText(content);
      setFileData(null);
    } else if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result.split(',')[1];
        setFileData({ mimeType: file.type, data: base64Data, name: file.name });
        setText(''); // Clear text if file is uploaded
      };
      reader.readAsDataURL(file);
    } else {
      setError('Unsupported file type. Please upload a .txt, .pdf, or image file.');
    }
  };

  const handleFile = (e) => processFile(e.target.files?.[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    processFile(e.dataTransfer.files?.[0]);
  };

  const decode = async () => {
    if (!text.trim() && !fileData) { setError('Please enter or upload your report text.'); return; }
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/decode-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, fileData }),
      });
      const data = await res.json();
      setResult(data);
      addReportDecoded({ summary: data.summary, assessment: data.overallAssessment });
    } catch {
      setError('Failed to decode the report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020409]">
      {/* Header */}
      <div className="bg-[#0b1629] border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-700 text-[#f0f4ff]">Medical Report Decoder</h1>
          <p className="text-sm text-[rgba(240,244,255,0.4)] mt-0.5">Upload or paste your lab report — AI translates it to plain English</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">

        {/* Upload area */}
        {!result && (
          <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-4">
            <div className="border-2 border-dashed border-[rgba(255,255,255,0.06)] hover:border-blue-300/50 transition-colors duration-200 rounded-lg">
              <FileUpload onChange={(files) => processFile(files[0])} />
            </div>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 border-t border-[rgba(255,255,255,0.06)]" />
              <span className="text-xs text-[rgba(240,244,255,0.3)] font-500">OR PASTE TEXT</span>
              <div className="flex-1 border-t border-[rgba(255,255,255,0.06)]" />
            </div>

            {fileData ? (
              <div className="flex items-center justify-between bg-blue-500/100/10 border border-blue-500/20 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div>
                    <p className="text-sm font-600 text-slate-800">{fileData.name}</p>
                    <p className="text-xs text-[rgba(240,244,255,0.4)]">File attached for analysis</p>
                  </div>
                </div>
                <button onClick={() => setFileData(null)} className="p-1 text-[rgba(240,244,255,0.3)] hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your medical report, lab results, or prescription here..."
                rows={8}
                className="w-full border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-3 text-sm text-slate-800 placeholder:text-[rgba(240,244,255,0.3)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono"
              />
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => setText(SAMPLE_REPORT)}
                className="text-xs text-[rgba(240,244,255,0.4)] hover:text-slate-800 underline"
              >
                Use sample CBC report
              </button>
              <div className="flex-1" />
              {error && <p className="text-xs text-red-500">{error}</p>}
              <Button
                as="button"
                onClick={decode}
                disabled={loading || (!text.trim() && !fileData)}
                animating={loading}
                id="decode-report-btn"
                borderRadius="0.5rem"
                className="bg-blue-600 text-white text-sm font-500 px-5 py-2.5 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                borderClassName="bg-[radial-gradient(#93c5fd_40%,transparent_60%)]"
                duration={2000}
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Decode Report
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="space-y-4 fade-in">
            {/* Summary */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)]">Summary</h2>
                <AssessmentBadge assessment={result.overallAssessment} />
              </div>
              <p className="text-sm text-[rgba(240,244,255,0.8)] leading-relaxed">{result.summary}</p>
            </div>

            {/* Abnormal values */}
            {result.abnormal?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  Values Requiring Attention ({result.abnormal.length})
                </h2>
                <div className="space-y-3">
                  {result.abnormal.map((item, i) => (
                    <div key={i} className={`border rounded-lg p-4 ${item.status === 'high' ? 'border-red-500/20 bg-red-500/100/10' : 'border-amber-500/20 bg-amber-500/100/10'}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-600 text-slate-800">{item.name}</span>
                        <span className={`text-xs font-700 px-2 py-0.5 rounded ${item.status === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                          {item.status === 'high' ? '↑ HIGH' : '↓ LOW'}
                        </span>
                        <span className="text-xs text-[rgba(240,244,255,0.4)] ml-auto">{item.value} <span className="text-[rgba(240,244,255,0.3)]">(ref: {item.reference})</span></span>
                      </div>
                      <p className="text-xs text-[rgba(240,244,255,0.6)] leading-relaxed">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Normal values (collapsible) */}
            {result.normal?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden">
                <button
                  onClick={() => setShowNormal(!showNormal)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#020409]"
                >
                  <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Normal Values ({result.normal.length})
                  </h2>
                  <svg className={`w-4 h-4 text-[rgba(240,244,255,0.3)] transition-transform ${showNormal ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showNormal && (
                  <div className="px-5 pb-4 space-y-2 border-t border-slate-100">
                    {result.normal.map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 text-sm border-b border-slate-50 last:border-0">
                        <span className="font-500 text-[rgba(240,244,255,0.8)]">{item.name}</span>
                        <div className="text-right">
                          <span className="text-emerald-400 font-500 mr-3">{item.value}</span>
                          <span className="text-xs text-[rgba(240,244,255,0.3)]">{item.reference}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Doctor questions */}
            {result.questionsForDoctor?.length > 0 && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Questions to Ask Your Doctor</h2>
                <ul className="space-y-2">
                  {result.questionsForDoctor.map((q, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[rgba(240,244,255,0.8)]">
                      <span className="w-5 h-5 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-xs font-600 flex-shrink-0 mt-0.5">?</span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => { setResult(null); setText(''); setFileData(null); }}
              className="text-sm text-blue-600 hover:text-blue-800 font-500 flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Decode Another Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
