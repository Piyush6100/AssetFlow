const fs = require('fs');
const glob = require('glob');

const files = glob.sync('src/**/*.{ts,tsx}');
let totalFixes = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  const regex = /(\/\/[^\n]*?)\s+(const|let|var|return|function|if|for|while|try|catch|export|import)\b/g;
  
  let match;
  while ((match = regex.exec(content)) !== null) {
    content = content.replace(regex, '$1\n$2');
  }
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
    totalFixes++;
  }
}
console.log('Total files fixed:', totalFixes);
