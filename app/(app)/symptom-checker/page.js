'use client';

import { useState, useRef, useEffect } from 'react';
import ChatBubble from '@/components/ChatBubble';
import BodyMap from '@/components/BodyMap';
import UrgencyBadge from '@/components/UrgencyBadge';
import { addSymptomCheck } from '@/lib/storage';
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholders-and-vanish-input';

const INITIAL_MSG = { role: 'assistant', content: "Hello! I'm MediSense AI, your triage assistant. Please tell me what symptoms you're experiencing, and I'll help assess the situation. You can also click on the body map to indicate the affected areas." };

export default function SymptomCheckerPage() {
  const [messages, setMessages] = useState([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [bodyParts, setBodyParts] = useState([]);
  const [result, setResult] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/symptom-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages.slice(1), bodyParts }),
      });

      const data = await res.json();

      const aiMsg = { role: 'assistant', content: data.reply };
      setMessages((prev) => [...prev, aiMsg]);

      if (data.complete) {
        setResult(data);
        addSymptomCheck({ symptoms: userMsg.content, urgency: data.urgency, conditions: data.conditions });
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const resetChat = () => {
    setMessages([INITIAL_MSG]);
    setResult(null);
    setBodyParts([]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-[#020409]">
      {/* Header */}
      <div className="bg-[#0b1629] border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-700 text-[#f0f4ff]">Symptom Checker</h1>
            <p className="text-sm text-[rgba(240,244,255,0.4)] mt-0.5">AI-powered triage with urgency assessment</p>
          </div>
          {result && (
            <button onClick={resetChat} className="text-sm text-blue-600 hover:text-blue-800 font-500 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Check
            </button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Body Map Panel */}
          <div className="lg:col-span-1">
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] sticky top-6">
              <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-4">Affected Areas</h2>
              <BodyMap selected={bodyParts} onSelect={setBodyParts} />
            </div>
          </div>

          {/* Chat Panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* Result card */}
            {result && (
              <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] fade-in">
                <h2 className="text-sm font-600 text-[rgba(240,244,255,0.8)] mb-3">Assessment Result</h2>
                <UrgencyBadge level={result.urgency} />

                {result.conditions?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-600 text-[rgba(240,244,255,0.4)] uppercase tracking-wider mb-2">Possible Conditions</p>
                    <div className="flex flex-wrap gap-2">
                      {result.conditions.map((c) => (
                        <span key={c} className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full">{c}</span>
                      ))}
                    </div>
                  </div>
                )}

                {result.nextSteps?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-600 text-[rgba(240,244,255,0.4)] uppercase tracking-wider mb-2">Next Steps</p>
                    <ul className="space-y-1.5">
                      {result.nextSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[rgba(240,244,255,0.8)]">
                          <span className="w-5 h-5 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-xs font-600 flex-shrink-0 mt-0.5">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-xs text-[rgba(240,244,255,0.3)] mt-4 pt-3 border-t border-slate-100">⚠️ This is informational only — not a medical diagnosis. Consult a healthcare professional.</p>
              </div>
            )}

            {/* Chat messages */}
            <div className="bg-[#0b1629] border border-[rgba(255,255,255,0.06)] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex flex-col h-[480px]">
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((msg, i) => (
                  <ChatBubble key={i} role={msg.role} content={msg.content} />
                ))}
                {loading && <ChatBubble role="assistant" isLoading />}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="border-t border-slate-100 p-4">
                <PlaceholdersAndVanishInput
                  placeholders={[
                    "Describe your symptoms...",
                    "I have a headache and fever...",
                    "Feeling chest pain and shortness of breath...",
                    "My stomach has been hurting for 2 days...",
                    "I've been feeling dizzy and nauseous...",
                  ]}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  disabled={loading || !!result}
                />
                <p className="text-xs text-[rgba(240,244,255,0.3)] mt-2">Press Enter to send</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
