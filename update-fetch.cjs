const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  // Skip Login and Signup as they don't need the authenticated wrapper
  if (file === 'Login.tsx' || file === 'Signup.tsx' || file === 'Landing.tsx') continue;

  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let modified = false;

  if (content.includes("fetch('/api/") || content.includes("fetch(`/api/")) {
    if (!content.includes("import { api }")) {
      content = "import { api } from '../utils/api';\n" + content;
    }
    content = content.replace(/fetch\('/g, "api.fetch('");
    content = content.replace(/fetch\(`/g, "api.fetch(`");
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
}
