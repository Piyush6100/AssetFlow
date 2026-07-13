const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../');

const replacements = [
  // 1. First, strip all dark: variants for slate colors to avoid conflicts
  { regex: /dark:bg-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:border-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:text-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:divide-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:hover:bg-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:hover:text-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:hover:border-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:ring-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:group-hover:text-slate-\d+(\/\d+)?/g, replacement: '' },
  { regex: /dark:group-hover:bg-slate-\d+(\/\d+)?/g, replacement: '' },

  // 2. Replace hardcoded Light/Dark mode backgrounds
  { regex: /bg-slate-950/g, replacement: 'bg-background' },
  { regex: /bg-slate-900/g, replacement: 'bg-card' },
  { regex: /bg-slate-850/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-800/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-700/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-200/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-100/g, replacement: 'bg-surface-secondary' },
  { regex: /bg-slate-50/g, replacement: 'bg-background' },

  // 3. Replace text colors
  { regex: /text-slate-950/g, replacement: 'text-text-primary' },
  { regex: /text-slate-900/g, replacement: 'text-text-primary' },
  { regex: /text-slate-800/g, replacement: 'text-text-primary' },
  { regex: /text-slate-700/g, replacement: 'text-text-secondary' },
  { regex: /text-slate-600/g, replacement: 'text-text-secondary' },
  { regex: /text-slate-500/g, replacement: 'text-text-muted' },
  { regex: /text-slate-400/g, replacement: 'text-text-muted' },
  { regex: /text-slate-300/g, replacement: 'text-text-secondary' },
  { regex: /text-slate-200/g, replacement: 'text-text-primary' },
  { regex: /text-slate-150/g, replacement: 'text-text-primary' },
  { regex: /text-slate-100/g, replacement: 'text-text-primary' },

  // 4. Replace border colors
  { regex: /border-slate-[0-9]{2,3}/g, replacement: 'border-border' },
  
  // 5. Replace divide colors
  { regex: /divide-slate-[0-9]{2,3}/g, replacement: 'divide-border' },

  // 6. Replace ring colors
  { regex: /ring-slate-[0-9]{2,3}/g, replacement: 'ring-border' },

  // 7. Replace white backgrounds/text that shouldn't be hardcoded if they were meant for themes
  // Only some bg-whites, but we'll leave bg-white alone unless they were paired with dark:
  // We already replaced dark:bg-slate-900 earlier. If there is a lone "bg-white", we can change it to bg-card or bg-surface.
  { regex: /\bbg-white\b/g, replacement: 'bg-card' },

  // 8. Clean up extra spaces left from stripping
  { regex: /\s{2,}/g, replacement: ' ' },
  { regex: / "\}/g, replacement: '"}' },
  { regex: / "/g, replacement: '"' },
  { regex: / \`/g, replacement: '`' },
  { regex: / className=" "/g, replacement: '' }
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
      if (file !== 'scripts') walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.js')) {
      processFile(fullPath);
    }
  }
}

walkDir(componentsDir);
console.log('Deep Component refactoring complete!');
