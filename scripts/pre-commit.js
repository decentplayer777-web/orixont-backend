const fs = require('fs');
const path = require('path');

console.log('🔍 Running pre-commit custom checks...');

// 1. Check for TODO/FIXME comments
function checkTODOs() {
  const files = getJsFiles('./src'); // adjust path to your source code folder
  let todoCount = 0;
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(/TODO|FIXME/g);
    if (matches) {
      todoCount += matches.length;
      console.warn(`⚠️ TODO/FIXME found in ${file}`);
    }
  });
  if (todoCount > 0) {
    console.error(`❌ Found ${todoCount} TODO/FIXME comments! Please address before committing.`);
    process.exit(1);
  }
}

// 2. Check for console.log statements (discourage usage)
function checkConsoleLogs() {
  const files = getJsFiles('./src');
  let logCount = 0;
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(/console\.log/g);
    if (matches) {
      logCount += matches.length;
      console.warn(`⚠️ console.log found in ${file}`);
    }
  });
  if (logCount > 0) {
    console.error(`❌ Found ${logCount} console.log statements! Please remove or replace with logger.`);
    process.exit(1);
  }
}

// Helper to recursively get JS files
function getJsFiles(dir, files_ = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getJsFiles(fullPath, files_);
    } else if (file.endsWith('.js')) {
      files_.push(fullPath);
    }
  }
  return files_;
}

try {
  checkTODOs();
  checkConsoleLogs();
  console.log('✅ Custom pre-commit checks passed!');
} catch (e) {
  console.error(e);
  process.exit(1);
}
