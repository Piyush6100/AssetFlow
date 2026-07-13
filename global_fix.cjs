const fs = require('fs');
const glob = require('glob');

const files = glob.sync('src/**/*.{ts,tsx}');
let totalFilesFixed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  // Replace // comment text const/let/var/return/if/for...
  content = content.replace(/(\/\/[^\n]*?) (const|let|var|return|function|if|for|while|try|catch|export|import)\b/g, '$1\n$2');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
    totalFilesFixed++;
  }
}
console.log('Total files fixed:', totalFilesFixed);
