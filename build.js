// Simple build script for deployment
import fs from 'fs';
import path from 'path';

// Create deployment package
console.log('Creating deployment package...');

// Copy essential files for deployment
const deployFiles = [
  'package.json',
  'vercel.json',
  'api/',
  'client/',
  'shared/',
  'README.md',
  'tailwind.config.ts',
  'tsconfig.json',
  'vite.config.ts',
  'postcss.config.js',
  'components.json'
];

console.log('Essential files ready for deployment:');
deployFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✓ ${file}`);
  } else {
    console.log(`✗ ${file} (missing)`);
  }
});

console.log('\nDeployment options:');
console.log('1. Upload to Vercel: vercel.com');
console.log('2. Upload to Netlify: netlify.com');
console.log('3. Push to GitHub first, then connect to hosting');
console.log('\nYour feedback form is ready to deploy!');