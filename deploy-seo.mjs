#!/usr/bin/env node

/**
 * Terbit Calculator - Automated SEO Deployment Script (Node.js)
 * Cross-platform deployment for Windows, Mac, and Linux
 * Usage: node deploy-seo.mjs /path/to/terbit-calculator
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Color codes
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(color, message) {
  console.log(`${color}${message}${colors.reset}`);
}

function copyFile(source, destination) {
  try {
    const content = fs.readFileSync(source, 'utf-8');
    fs.writeFileSync(destination, content, 'utf-8');
    return true;
  } catch (error) {
    console.error(`Error copying file: ${error.message}`);
    return false;
  }
}

function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function backupDirectory(dirPath) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
  const backupPath = `${dirPath}_backup_${timestamp}`;
  
  try {
    // Simple backup using recursive copy
    const copyRecursive = (src, dest) => {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      
      fs.readdirSync(src).forEach(file => {
        const srcFile = path.join(src, file);
        const destFile = path.join(dest, file);
        
        if (fs.lstatSync(srcFile).isDirectory()) {
          copyRecursive(srcFile, destFile);
        } else {
          fs.copyFileSync(srcFile, destFile);
        }
      });
    };
    
    copyRecursive(dirPath, backupPath);
    return backupPath;
  } catch (error) {
    console.error(`Backup failed: ${error.message}`);
    return null;
  }
}

async function main() {
  const projectPath = process.argv[2];

  if (!projectPath) {
    log(colors.red, 'Error: Project path not provided');
    log(colors.yellow, 'Usage: node deploy-seo.mjs /path/to/terbit-calculator');
    process.exit(1);
  }

  // Verify project exists
  if (!fs.existsSync(projectPath)) {
    log(colors.red, `Error: Project path does not exist: ${projectPath}`);
    process.exit(1);
  }

  log(colors.blue, '========================================');
  log(colors.blue, 'Terbit Calculator - SEO Deployment');
  log(colors.blue, '========================================');
  console.log('');

  // Phase 1: Backup
  log(colors.yellow, '[Phase 1] Creating backup...');
  const backupPath = backupDirectory(projectPath);
  if (backupPath) {
    log(colors.green, `✓ Backup created: ${backupPath}`);
  } else {
    log(colors.red, '✗ Backup failed');
  }
  console.log('');

  // Phase 2: Create directory structure
  log(colors.yellow, '[Phase 2] Creating directory structure...');
  ensureDirectoryExists(path.join(projectPath, 'client/src/lib'));
  ensureDirectoryExists(path.join(projectPath, 'public'));
  log(colors.green, '✓ Directories created');
  console.log('');

  // Phase 3: Deploy code files
  log(colors.yellow, '[Phase 3] Deploying code libraries...');
  
  const files = [
    {
      source: 'SEO_METADATA_LIBRARY.ts',
      destination: 'client/src/lib/seo-metadata.ts',
      name: 'SEO metadata library',
    },
    {
      source: 'SEO_SCHEMA_GENERATOR.ts',
      destination: 'client/src/lib/seo-schema.ts',
      name: 'SEO schema generator',
    },
    {
      source: 'LANGUAGE_CONFIG.ts',
      destination: 'client/src/lib/language-config.ts',
      name: 'Language configuration',
    },
    {
      source: 'INTERNAL_LINKING_STRATEGY.ts',
      destination: 'client/src/lib/internal-linking.ts',
      name: 'Internal linking strategy',
    },
  ];

  let codeFilesDeployed = 0;
  for (const file of files) {
    const sourcePath = path.join(__dirname, file.source);
    const destPath = path.join(projectPath, file.destination);
    
    if (fs.existsSync(sourcePath)) {
      if (copyFile(sourcePath, destPath)) {
        log(colors.green, `✓ ${file.name} deployed`);
        codeFilesDeployed++;
      } else {
        log(colors.red, `✗ ${file.name} failed`);
      }
    } else {
      log(colors.red, `✗ ${file.source} not found`);
    }
  }
  console.log('');

  // Phase 4: Deploy configuration files
  log(colors.yellow, '[Phase 4] Deploying configuration files...');
  
  const configFiles = [
    {
      source: 'sitemap.xml',
      destination: 'public/sitemap.xml',
      name: 'Sitemap',
    },
    {
      source: 'sitemap-index.xml',
      destination: 'public/sitemap-index.xml',
      name: 'Sitemap index',
    },
    {
      source: 'MULTILINGUAL_SITEMAP.xml',
      destination: 'public/sitemap-multilingual.xml',
      name: 'Multi-language sitemap',
    },
    {
      source: 'robots.txt',
      destination: 'public/robots.txt',
      name: 'Robots.txt',
    },
    {
      source: '.htaccess',
      destination: '.htaccess',
      name: '.htaccess (Apache)',
    },
  ];

  let configFilesDeployed = 0;
  for (const file of configFiles) {
    const sourcePath = path.join(__dirname, file.source);
    const destPath = path.join(projectPath, file.destination);
    
    if (fs.existsSync(sourcePath)) {
      if (copyFile(sourcePath, destPath)) {
        log(colors.green, `✓ ${file.name} deployed`);
        configFilesDeployed++;
      } else {
        log(colors.red, `✗ ${file.name} failed`);
      }
    } else {
      log(colors.red, `✗ ${file.source} not found`);
    }
  }
  console.log('');

  // Phase 5: Verify deployment
  log(colors.yellow, '[Phase 5] Verifying deployment...');
  
  const filesToCheck = [
    path.join(projectPath, 'client/src/lib/seo-metadata.ts'),
    path.join(projectPath, 'client/src/lib/seo-schema.ts'),
    path.join(projectPath, 'client/src/lib/language-config.ts'),
    path.join(projectPath, 'client/src/lib/internal-linking.ts'),
    path.join(projectPath, 'public/sitemap.xml'),
    path.join(projectPath, 'public/robots.txt'),
  ];

  let verified = 0;
  for (const file of filesToCheck) {
    if (fs.existsSync(file)) {
      log(colors.green, `✓ ${path.basename(file)}`);
      verified++;
    } else {
      log(colors.red, `✗ ${path.basename(file)} - NOT FOUND`);
    }
  }
  console.log('');

  // Summary
  log(colors.blue, '========================================');
  log(colors.blue, 'Deployment Summary');
  log(colors.blue, '========================================');
  log(colors.green, `Files verified: ${verified} / 6`);
  log(colors.blue, `Project path: ${projectPath}`);
  if (backupPath) {
    log(colors.blue, `Backup path: ${backupPath}`);
  }
  console.log('');

  if (verified === 6) {
    log(colors.green, '✓ All files deployed successfully!');
    console.log('');
    log(colors.yellow, 'Next steps:');
    console.log(`1. cd ${projectPath}`);
    console.log('2. npm install (if needed)');
    console.log('3. npm run build');
    console.log('4. npm run preview (to test locally)');
    console.log('5. Deploy to production');
    console.log('');
    log(colors.yellow, 'Testing:');
    console.log('- Visit: https://terbit-calculator.com/financial/mortgage');
    console.log('- Check DevTools → Head section for meta tags and schema');
    console.log('- Validate at: https://validator.schema.org/');
    console.log('');
    process.exit(0);
  } else {
    log(colors.red, '✗ Some files failed to deploy');
    if (backupPath) {
      log(colors.yellow, `Check backup at: ${backupPath}`);
    }
    process.exit(1);
  }
}

main().catch(error => {
  log(colors.red, `Fatal error: ${error.message}`);
  process.exit(1);
});
