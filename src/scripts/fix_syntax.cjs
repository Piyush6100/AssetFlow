const fs = require('fs');

let d = fs.readFileSync('src/components/DashboardView.tsx', 'utf8');
d = d.replace(/name: d\.name\.split\(""\)\[0\], \/\* abbreviation assets \*\/: assignedAssets\.length, value: Math\.round\(assignedAssets\.reduce\(\(sum, a\) => sum \+ a\.value, 0\) \/ 1000\) \/\* in \*\/ \$K \}; \}\); \/\/ 3\. Asset utilization Trend \*\//g, 'name: d.name.split("")[0], /* abbreviation */ assets: assignedAssets.length, value: Math.round(assignedAssets.reduce((sum, a) => sum + a.value, 0) / 1000) /* in $K */ }; }); /* 3. Asset utilization Trend */');
fs.writeFileSync('src/components/DashboardView.tsx', d);

let n = fs.readFileSync('src/components/Navbar.tsx', 'utf8');
n = n.replace(/\/\* Handle Ctrl\+K shortcut \*\//g, '/* Handle Ctrl+K shortcut */'); // just in case
n = n.replace(/ \+K shortcut/g, ''); // wait, it might be `/* Handle Ctrl */+K shortcut`
n = n.replace(/\/\* Handle Ctrl \*\/\+K shortcut/g, '/* Handle Ctrl+K shortcut */');
// Looking at the Navbar.tsx error: `src/components/Navbar.tsx(1,1089): error TS1005: ',' expected.`
// Let's just remove all `/* Handle Ctrl */+K shortcut` and `/* Handle Ctrl */+K`
n = n.replace(/\/\* Handle Ctrl \*\/(\+K)?( shortcut)?/g, '/* Handle Ctrl+K shortcut */');
fs.writeFileSync('src/components/Navbar.tsx', n);

let r = fs.readFileSync('src/components/ReportsView.tsx', 'utf8');
// Error in Reports: `ReportsView.tsx(1,1603): error TS1003: Identifier expected.`
// Let's replace ALL `/* in */ USD` with `/* in USD */`
r = r.replace(/\/\* in \*\/ ([A-Za-z$]+)/g, '/* in $1 */');
fs.writeFileSync('src/components/ReportsView.tsx', r);

console.log('Fixed syntax!');
