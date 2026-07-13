const fs = require('fs');

let n = fs.readFileSync('src/components/Navbar.tsx', 'utf8');
n = n.replace(/\/\* Handle Ctrl\+K shortcut useEffect\(\(\) => \{ \*\//g, '/* Handle Ctrl+K shortcut */ useEffect(() => {');
fs.writeFileSync('src/components/Navbar.tsx', n);

let d = fs.readFileSync('src/components/DashboardView.tsx', 'utf8');
// Let's replace the whole bad comment if it exists
const badDashStr = `/* abbreviation assets: assignedAssets.length, value: Math.round(assignedAssets.reduce((sum, a) => sum + a.value, 0) / 1000) /* in */`;
const goodDashStr = `/* abbreviation */ assets: assignedAssets.length, value: Math.round(assignedAssets.reduce((sum, a) => sum + a.value, 0) / 1000) /* in $K */`;
d = d.replace(badDashStr, goodDashStr);
// wait, the previous fix syntax did `/* abbreviation assets */` but wait, my script output says `/* abbreviation assets: assignedAssets.length, val ... `
// I will just use regex to fix it because I don't know the exact string.
d = d.replace(/\/\* abbreviation assets: assignedAssets\.length, value: Math\.round\(assignedAssets\.reduce\(\(sum, a\) => sum \+ a\.value, 0\) \/ 1000\) \/\* in \*\//g, goodDashStr);
// What if it is `/* abbreviation */ assets:`? Let's check the previous `fix_syntax.cjs` and the console log.
// Console log showed `/* abbreviation assets: assignedAssets.length, ...`
// Let's just fix it by matching the prefix:
d = d.replace(/\/\* abbreviation assets: (.*?)\/\* in \*\//g, '/* abbreviation */ assets: $1 /* in $K */');
fs.writeFileSync('src/components/DashboardView.tsx', d);

let r = fs.readFileSync('src/components/ReportsView.tsx', 'utf8');
r = r.replace(/\/\* in \$K Count: deptAssets\.length \}; \}\); \*\//g, '/* in $K */ Count: deptAssets.length }; });');
fs.writeFileSync('src/components/ReportsView.tsx', r);

console.log('Fixed block comments again!');
