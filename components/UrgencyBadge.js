export default function UrgencyBadge({ level }) {
  const config = {
    emergency: { label: 'Emergency', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', dot: 'bg-red-500', desc: 'Seek immediate emergency care' },
    urgent: { label: 'Urgent', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500', desc: 'See a doctor within 24 hours' },
    routine: { label: 'Routine', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500', desc: 'Schedule a regular appointment' },
  };

  const c = config[level] || config.routine;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border ${c.bg} ${c.border}`}>
      <span className={`w-2 h-2 rounded-full ${c.dot} animate-pulse`} />
      <div>
        <span className={`text-sm font-600 ${c.text}`}>{c.label}</span>
        <span className={`text-xs ${c.text} opacity-75 ml-2`}>{c.desc}</span>
      </div>
    </div>
  );
}
