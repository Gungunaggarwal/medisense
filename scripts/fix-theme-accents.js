const fs = require('fs');
const path = require('path');

const filesToFix = [
  'app/(app)/health-profile/page.js',
  'app/(app)/medications/page.js',
  'app/(app)/report-decoder/page.js',
  'app/(app)/symptom-checker/page.js'
];

const replacements = {
  // Red
  'bg-red-50/40': 'bg-red-500/10',
  'bg-red-50': 'bg-red-500/10',
  'bg-red-100': 'bg-red-500/20',
  'border-red-100': 'border-red-500/20',
  'border-red-200': 'border-red-500/20',
  'text-red-700': 'text-red-400',
  
  // Amber
  'bg-amber-50/40': 'bg-amber-500/10',
  'bg-amber-50': 'bg-amber-500/10',
  'bg-amber-100': 'bg-amber-500/20',
  'border-amber-100': 'border-amber-500/20',
  'border-amber-200': 'border-amber-500/20',
  'text-amber-700': 'text-amber-400',

  // Blue
  'bg-blue-50/50': 'bg-blue-500/10',
  'bg-blue-50/30': 'bg-blue-500/5',
  'bg-blue-50': 'bg-blue-500/10',
  'bg-blue-100': 'bg-blue-500/20',
  'border-blue-100': 'border-blue-500/20',
  'border-blue-200': 'border-blue-500/20',
  'text-blue-700': 'text-blue-400',

  // Emerald
  'bg-emerald-50': 'bg-emerald-500/10',
  'bg-emerald-100': 'bg-emerald-500/20',
  'border-emerald-200': 'border-emerald-500/20',
  'text-emerald-700': 'text-emerald-400',

  // Others
  'bg-slate-200': 'bg-slate-800'
};

filesToFix.forEach(relPath => {
  const fullPath = path.join(__dirname, '..', relPath);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  Object.entries(replacements).forEach(([oldClass, newClass]) => {
    // Need to match exactly, but some have slashes so word boundaries might fail. 
    // Just use string split and join.
    content = content.split(oldClass).join(newClass);
  });
  
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Fixed accents in ${relPath}`);
});
