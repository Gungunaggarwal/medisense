'use client';

import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';

const RISK_COLORS = {
  low: '#10b981',
  moderate: '#f59e0b',
  high: '#ef4444',
};

function getRiskLevel(score) {
  if (score < 30) return 'low';
  if (score < 65) return 'moderate';
  return 'high';
}

function getRiskLabel(score) {
  if (score < 30) return 'Low Risk';
  if (score < 65) return 'Moderate';
  return 'High Risk';
}

export function RiskGauge({ label, score }) {
  const level = getRiskLevel(score);
  const color = RISK_COLORS[level];
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm">
      <div className="relative w-28 h-28">
        <svg width="112" height="112" viewBox="0 0 112 112">
          <circle cx="56" cy="56" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" />
          <circle
            cx="56" cy="56" r="40"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 56 56)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-700 text-slate-900">{score}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-600 text-slate-800">{label}</p>
        <span
          className="text-xs font-500 px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {getRiskLabel(score)}
        </span>
      </div>
    </div>
  );
}
