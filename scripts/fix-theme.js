const fs = require('fs');
const path = require('path');

const filesToFix = [
  'app/(app)/health-profile/page.js',
  'app/(app)/medications/page.js',
  'app/(app)/report-decoder/page.js',
  'app/(app)/symptom-checker/page.js'
];

const replacements = {
  'bg-slate-50': 'bg-[#020409]',
  'bg-white': 'bg-[#0b1629]',
  'border-slate-200': 'border-[rgba(255,255,255,0.06)]',
  'text-slate-900': 'text-[#f0f4ff]',
  'text-slate-700': 'text-[rgba(240,244,255,0.8)]',
  'text-slate-600': 'text-[rgba(240,244,255,0.6)]',
  'text-slate-500': 'text-[rgba(240,244,255,0.4)]',
  'text-slate-400': 'text-[rgba(240,244,255,0.3)]',
  'hover:bg-slate-50': 'hover:bg-[rgba(255,255,255,0.03)]',
  'hover:border-slate-300': 'hover:border-[rgba(255,255,255,0.15)]',
  'shadow-sm': 'shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
};

filesToFix.forEach(relPath => {
  const fullPath = path.join(__dirname, '..', relPath);
  if (!fs.existsSync(fullPath)) {
    console.log(`Skipping ${fullPath}`);
    return;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Do replacements
  Object.entries(replacements).forEach(([oldClass, newClass]) => {
    // We use a regex to match the exact class name
    const regex = new RegExp(`\\b${oldClass}\\b`, 'g');
    content = content.replace(regex, newClass);
  });
  
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Fixed ${relPath}`);
});
