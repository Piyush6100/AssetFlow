const fs = require('fs');
const path = require('path');

const files = [
  'DashboardView.tsx',
  'Navbar.tsx',
  'ReportsView.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, '..', 'components', file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix Navbar.tsx
    content = content.replace(/\/\* Handle Ctrl \*\/\+K shortcut/g, '/* Handle Ctrl+K shortcut */');
    content = content.replace(/\/\* Handle Ctrl \*\/\+K/g, '/* Handle Ctrl+K */');

    // Fix DashboardView.tsx
    content = content.replace(/\/\* 2 \*\/ , 3, 4/g, '/* 2, 3, 4 */');
    content = content.replace(/\/\* abbreviation assets \*\//g, '/* abbreviation assets */');
    // If it was `/* abbreviation assets */ ...` I'll just remove the abbreviation part since it was probably `// abbreviation for assets`
    content = content.replace(/\/\* abbreviation assets \*\/(.*?)(?=\s*(const|let|var|if|function|\{))/g, '/* abbreviation assets $1 */');

    // Fix ReportsView.tsx and DashboardView.tsx 'in USD'
    content = content.replace(/\/\* in \*\/ ([A-Za-z]+)/g, '/* in $1 */');
    
    fs.writeFileSync(filePath, content, 'utf8');
  }
});
console.log('Fixed block comments');
