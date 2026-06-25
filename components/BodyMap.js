'use client';

const bodyParts = [
  { id: 'head', label: 'Head', d: 'M100,20 a30,30 0 1,1 0,0.001', cx: 100, cy: 42, r: 28 },
  { id: 'neck', label: 'Neck', rect: [88, 70, 24, 18] },
  { id: 'chest', label: 'Chest', rect: [60, 88, 80, 50] },
  { id: 'abdomen', label: 'Abdomen', rect: [65, 138, 70, 45] },
  { id: 'left-arm', label: 'Left Arm', rect: [20, 92, 38, 90] },
  { id: 'right-arm', label: 'Right Arm', rect: [142, 92, 38, 90] },
  { id: 'left-leg', label: 'Left Leg', rect: [65, 185, 32, 110] },
  { id: 'right-leg', label: 'Right Leg', rect: [103, 185, 32, 110] },
];

export default function BodyMap({ selected, onSelect }) {
  const isSelected = (id) => selected.includes(id);

  const handleClick = (id) => {
    if (isSelected(id)) {
      onSelect(selected.filter((s) => s !== id));
    } else {
      onSelect([...selected, id]);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-slate-500 text-center">Click on a body part to select affected areas</p>
      <div className="relative">
        <svg width="200" height="300" viewBox="0 0 200 300" className="drop-shadow-sm">
          {/* Head */}
          <circle
            cx={100} cy={42} r={28}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('head') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('head')}
          />
          <text x={100} y={47} textAnchor="middle" className="text-xs fill-slate-600 pointer-events-none" fontSize="9">Head</text>

          {/* Neck */}
          <rect x={88} y={70} width={24} height={18}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('neck') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('neck')}
          />

          {/* Chest */}
          <rect x={60} y={88} width={80} height={50} rx={4}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('chest') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('chest')}
          />
          <text x={100} y={118} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="9">Chest</text>

          {/* Abdomen */}
          <rect x={65} y={138} width={70} height={45} rx={4}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('abdomen') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('abdomen')}
          />
          <text x={100} y={165} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="9">Abdomen</text>

          {/* Left Arm */}
          <rect x={20} y={92} width={38} height={90} rx={8}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('left-arm') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('left-arm')}
          />
          <text x={39} y={142} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="8">L.Arm</text>

          {/* Right Arm */}
          <rect x={142} y={92} width={38} height={90} rx={8}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('right-arm') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('right-arm')}
          />
          <text x={161} y={142} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="8">R.Arm</text>

          {/* Left Leg */}
          <rect x={65} y={185} width={32} height={110} rx={8}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('left-leg') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('left-leg')}
          />
          <text x={81} y={244} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="8">L.Leg</text>

          {/* Right Leg */}
          <rect x={103} y={185} width={32} height={110} rx={8}
            className={`cursor-pointer transition-all duration-200 stroke-2 ${isSelected('right-leg') ? 'fill-blue-200 stroke-blue-500' : 'fill-slate-100 stroke-slate-300 hover:fill-blue-50 hover:stroke-blue-300'}`}
            onClick={() => handleClick('right-leg')}
          />
          <text x={119} y={244} textAnchor="middle" className="fill-slate-600 pointer-events-none" fontSize="8">R.Leg</text>
        </svg>
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 justify-center">
          {selected.map((s) => (
            <span key={s} className="inline-flex items-center gap-1 text-xs bg-blue-50 border border-blue-200 text-blue-700 px-2 py-0.5 rounded-full">
              {s.replace('-', ' ')}
              <button onClick={() => handleClick(s)} className="hover:text-blue-900">×</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
