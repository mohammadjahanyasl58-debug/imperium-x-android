const fs = require('fs');
const html = fs.readFileSync('www/index.html', 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(x => x[1]);
if (!script.length) throw new Error('No inline JavaScript found');
for (const code of script) new Function(code);
console.log(`HTML source check passed (${script.length} inline script block).`);
