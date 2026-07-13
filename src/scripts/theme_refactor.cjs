const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../');

// The replacement mapping. Order matters (longer/more specific matches first).
const replacements = [
  // Backgrounds
  { regex: /bg-slate-50 dark:bg-slate-950/g, replacement: 'bg-background' },
  { regex: /bg-white\/70 dark:bg-slate-900\/75 backdrop-blur-xl/g, replacement: 'bg-navbar backdrop-blur-xl' },
  { regex: /bg-white\/70 dark:bg-slate-900\/75/g, replacement: 'bg-navbar' },
  { regex: /bg-white dark:bg-slate-900/g, replacement: 'bg-card' },
  { regex: /bg-white dark:bg-slate-950/g, replacement: 'bg-card' },
  { regex: /bg-slate-50 dark:bg-slate-900\/40/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50 dark:bg-slate-900/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-100 dark:bg-slate-800\/50/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-100\/70 dark:bg-slate-900\/30/g, replacement: 'bg-surface-secondary/70' },
  { regex: /bg-slate-100 dark:bg-slate-800\/60/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-100 dark:bg-slate-800/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50\/50 dark:bg-slate-950\/25/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50\/50 dark:bg-slate-800\/30/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50\/50 dark:bg-slate-950\/20/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50\/50 dark:bg-slate-800\/50/g, replacement: 'bg-surface-secondary' },
  { regex: /hover:bg-slate-50 dark:hover:bg-slate-800\/50/g, replacement: 'hover:bg-surface-secondary' },
  { regex: /hover:bg-slate-100 dark:hover:bg-slate-800\/60/g, replacement: 'hover:bg-surface-secondary' },
  { regex: /hover:bg-slate-100 dark:hover:bg-slate-800\/50/g, replacement: 'hover:bg-surface-secondary' },
  { regex: /hover:bg-slate-100 dark:hover:bg-slate-800/g, replacement: 'hover:bg-surface-secondary' },
  
  // Primary
  { regex: /bg-blue-600 dark:bg-blue-500/g, replacement: 'bg-primary' },
  { regex: /bg-blue-500 dark:bg-blue-400/g, replacement: 'bg-primary' },
  { regex: /text-blue-600 dark:text-blue-400/g, replacement: 'text-primary' },
  { regex: /text-blue-600/g, replacement: 'text-primary' },
  { regex: /bg-blue-600/g, replacement: 'bg-primary' },
  
  // Borders
  { regex: /border-slate-200\/80 dark:border-slate-800\/80/g, replacement: 'border-border' },
  { regex: /border-slate-100 dark:border-slate-800\/60/g, replacement: 'border-border' },
  { regex: /border-slate-100 dark:border-slate-800\/40/g, replacement: 'border-border' },
  { regex: /border-slate-200 dark:border-slate-800/g, replacement: 'border-border' },
  { regex: /border-slate-150 dark:border-slate-800\/80/g, replacement: 'border-border' },
  { regex: /border-transparent hover:border-slate-100 dark:hover:border-slate-800\/60/g, replacement: 'border-transparent hover:border-border' },
  { regex: /divide-slate-100 dark:divide-slate-800\/60/g, replacement: 'divide-border' },
  { regex: /divide-slate-100 dark:divide-slate-800/g, replacement: 'divide-border' },
  { regex: /border-slate-200/g, replacement: 'border-border' },
  { regex: /border-slate-100/g, replacement: 'border-border' },
  
  // Texts
  { regex: /text-slate-900 dark:text-slate-100/g, replacement: 'text-text-primary' },
  { regex: /text-slate-900 dark:text-slate-200/g, replacement: 'text-text-primary' },
  { regex: /text-slate-800 dark:text-slate-200/g, replacement: 'text-text-primary' },
  { regex: /text-slate-700 dark:text-slate-300/g, replacement: 'text-text-secondary' },
  { regex: /text-slate-600 dark:text-slate-400/g, replacement: 'text-text-secondary' },
  { regex: /text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200/g, replacement: 'text-text-muted hover:text-text-primary' },
  { regex: /text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300/g, replacement: 'text-text-muted hover:text-text-primary' },
  { regex: /text-slate-400 hover:text-slate-600 dark:hover:text-slate-200/g, replacement: 'text-text-muted hover:text-text-primary' },
  { regex: /text-slate-500 dark:text-slate-400/g, replacement: 'text-text-muted' },
  { regex: /text-slate-400 dark:text-slate-500/g, replacement: 'text-text-muted' },
  { regex: /text-slate-400 dark:text-slate-600/g, replacement: 'text-text-muted' },
  { regex: /text-slate-500/g, replacement: 'text-text-muted' },
  { regex: /text-slate-400/g, replacement: 'text-text-muted' },
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  replacements.forEach(({ regex, replacement }) => {
    content = content.replace(regex, replacement);
  });

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${path.basename(filePath)}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

walkDir(componentsDir);
console.log('Component refactoring complete!');
