const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Read the console capture script
const consoleCaptureScript = fs.readFileSync(
  path.join(__dirname, '..', 'public', 'dashboard-console-capture.js'),
  'utf8'
);

// Create the injection script tag
const scriptTag = `<script>${consoleCaptureScript}</script>`;

// Find all HTML files in the build output
const buildDir = path.join(__dirname, '..', '.next', 'static');
const htmlFiles = glob.sync('**/*.html', { cwd: buildDir });

console.log('Injecting console capture script into HTML files...');

htmlFiles.forEach(file => {
  const filePath = path.join(buildDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Inject script before closing head tag or at the beginning of body
  if (content.includes('</head>')) {
    content = content.replace('</head>', `${scriptTag}</head>`);
  } else if (content.includes('<body>')) {
    content = content.replace('<body>', `<body>${scriptTag}`);
  } else {
    // Fallback: add at the beginning of the file
    content = scriptTag + content;
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Injected script into ${file}`);
});

console.log('Console capture script injection complete!');