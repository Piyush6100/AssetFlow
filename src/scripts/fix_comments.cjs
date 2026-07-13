const fs = require('fs');
const path = require('path');

const fixes = [
  { file: 'AiAssistantPanel.tsx', replaces: [
    ['// Predictive ML States const', '/* Predictive ML States */ const'],
    ['// Run Real-time LLM query const', '/* Run Real-time LLM query */ const'],
    ['// Run ML diagnostic simulation const', '/* Run ML diagnostic simulation */ const']
  ]},
  { file: 'AllocationView.tsx', replaces: [
    ['// Handover state const', '/* Handover state */ const'],
    ['// List allocated assets vs unallocated const', '/* List allocated assets vs unallocated */ const']
  ]},
  { file: 'AssetDirectoryView.tsx', replaces: [
    ['// Selected asset for Details Drawer const', '/* Selected asset for Details Drawer */ const'],
    ['// Categories const', '/* Categories */ const'],
    ['// Categories [', '/* Categories */ ['],
    ['// Filtered Assets const', '/* Filtered Assets */ const']
  ]},
  { file: 'AssetRegistrationView.tsx', replaces: [
    ['// Custom specifications table builder const', '/* Custom specifications table builder */ const']
  ]},
  { file: 'AuditView.tsx', replaces: [
    ['// Evidence states const', '/* Evidence states */ const']
  ]},
  { file: 'DashboardView.tsx', replaces: [
    ['// Robust high-contrast static color styles for light and dark modes const', '/* Robust high-contrast static color styles for light and dark modes */ const'],
    ['// Quick Action Modal States const', '/* Quick Action Modal States */ const'],
    ['// Form Fields const', '/* Form Fields */ const'],
    ['// Compute stats const', '/* Compute stats */ const'],
    ['// Prep Chart Data const', '/* Prep Chart Data */ const'],
    ['// Prep Chart Data let', '/* Prep Chart Data */ let'],
    ['// 2, 3, 4', '/* 2, 3, 4 */'],
    ['// 2 ', '/* 2 */ '],
    ['// abbreviation assets', '/* abbreviation assets */'],
    ['// in ', '/* in */ ']
  ]},
  { file: 'LoginView.tsx', replaces: [
    ['// Focus next input automatically if', '/* Focus next input automatically */ if']
  ]},
  { file: 'MaintenanceView.tsx', replaces: [
    ['// New ticket state const', '/* New ticket state */ const'],
    ['// Group tickets by status const', '/* Group tickets by status */ const']
  ]},
  { file: 'Navbar.tsx', replaces: [
    ['// Handle Ctrl+K', '/* Handle Ctrl+K */'],
    ['// Handle Ctrl', '/* Handle Ctrl */']
  ]},
  { file: 'QrScannerView.tsx', replaces: [
    ['// Allocation handover states const', '/* Allocation handover states */ const'],
    ['// Pick a random asset from current database setTimeout', '/* Pick a random asset from current database */ setTimeout']
  ]},
  { file: 'ReportsView.tsx', replaces: [
    ['// Compute metrics const', '/* Compute metrics */ const'],
    ['// Capital Depreciation Forecast const', '/* Capital Depreciation Forecast */ const'],
    ['// Capital Depreciation Forecast let', '/* Capital Depreciation Forecast */ let'],
    ['// Allocation metrics by department const', '/* Allocation metrics by department */ const'],
    ['// in ', '/* in */ ']
  ]},
  { file: 'SettingsView.tsx', replaces: [
    ['// API Secrets config const', '/* API Secrets config */ const']
  ]}
];

fixes.forEach(fix => {
  const filePath = path.join(__dirname, '..', 'components', fix.file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Also blindly replace all `// ` that are left, just in case! 
    // We can use a regex: replace `// (.*?) (const|let|if|setTimeout|return|var|function|\[)` with `/* $1 */ $2`
    content = content.replace(/\/\/ (.*?) (const|let|if|setTimeout|return|var|function|\[|\()/g, '/* $1 */ $2');
    
    fix.replaces.forEach(([search, replace]) => {
      content = content.split(search).join(replace);
    });
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed ${fix.file}`);
  }
});
