# Terbit Calculator - Automated SEO Deployment Instructions

## Overview

This package contains three automated deployment scripts for different operating systems:
- **Linux/Mac:** `DEPLOY_SEO.sh` (Bash script)
- **Windows:** `DEPLOY_SEO.bat` (Batch script)
- **Cross-platform:** `deploy-seo.mjs` (Node.js script)

Choose the script that matches your operating system.

---

## Prerequisites

### For Linux/Mac Users
- Bash shell
- Basic command-line knowledge
- Write permissions to the project directory

### For Windows Users
- Windows 7 or later
- Command Prompt or PowerShell
- Write permissions to the project directory

### For Node.js Script (All Platforms)
- Node.js 14+ installed
- npm or yarn
- Write permissions to the project directory

---

## Quick Start

### Option 1: Linux/Mac (Bash)

```bash
# 1. Download the deployment package
# (You already have it in /home/ubuntu/upload/)

# 2. Make the script executable
chmod +x DEPLOY_SEO.sh

# 3. Run the deployment
./DEPLOY_SEO.sh /path/to/terbit-calculator

# Example:
./DEPLOY_SEO.sh ~/projects/terbit-calculator
```

### Option 2: Windows (Batch)

```batch
REM 1. Open Command Prompt or PowerShell

REM 2. Navigate to the deployment package directory
cd C:\path\to\deployment\package

REM 3. Run the deployment
DEPLOY_SEO.bat C:\path\to\terbit-calculator

REM Example:
DEPLOY_SEO.bat C:\Users\YourName\projects\terbit-calculator
```

### Option 3: Cross-Platform (Node.js)

```bash
# Works on Windows, Mac, and Linux

# 1. Make sure Node.js is installed
node --version

# 2. Run the deployment
node deploy-seo.mjs /path/to/terbit-calculator

# Example (Linux/Mac):
node deploy-seo.mjs ~/projects/terbit-calculator

# Example (Windows):
node deploy-seo.mjs C:\Users\YourName\projects\terbit-calculator
```

---

## What the Scripts Do

### Automatic Actions

1. **Creates Backup** - Full backup of your project before any changes
2. **Creates Directories** - Sets up required folder structure
3. **Deploys Code Files** - Copies 4 TypeScript libraries:
   - `seo-metadata.ts` - Metadata for 26 calculators
   - `seo-schema.ts` - JSON-LD structured data
   - `language-config.ts` - Multi-language support
   - `internal-linking.ts` - Internal linking strategy

4. **Deploys Configuration** - Copies 5 configuration files:
   - `sitemap.xml` - Search engine sitemap
   - `sitemap-index.xml` - Sitemap index
   - `sitemap-multilingual.xml` - Multi-language sitemap
   - `robots.txt` - Crawler directives
   - `.htaccess` - Apache server configuration

5. **Verifies Deployment** - Checks all files were copied correctly

### No Manual Action Needed

The scripts handle everything automatically. You just need to:
1. Run the script once
2. Provide the project path
3. Wait for completion

---

## Step-by-Step Walkthrough

### Step 1: Locate Your Project

Find where terbit-calculator.com is stored on your computer:

**Linux/Mac:**
```bash
find ~ -name "terbit-calculator" -type d
```

**Windows:**
- Usually in `C:\Users\YourName\projects\`
- Or wherever you cloned/downloaded it

### Step 2: Run the Deployment Script

**Linux/Mac:**
```bash
cd /path/to/deployment/package
chmod +x DEPLOY_SEO.sh
./DEPLOY_SEO.sh /path/to/terbit-calculator
```

**Windows:**
```batch
cd C:\path\to\deployment\package
DEPLOY_SEO.bat C:\path\to\terbit-calculator
```

**Node.js (All Platforms):**
```bash
node deploy-seo.mjs /path/to/terbit-calculator
```

### Step 3: Wait for Completion

The script will display progress:
```
========================================
Terbit Calculator - SEO Deployment
========================================

[Phase 1] Creating backup...
✓ Backup created: /path/to/terbit-calculator_backup_20260511_120000

[Phase 2] Creating directory structure...
✓ Directories created

[Phase 3] Deploying code libraries...
✓ SEO metadata library deployed
✓ SEO schema generator deployed
✓ Language configuration deployed
✓ Internal linking strategy deployed

[Phase 4] Deploying configuration files...
✓ Sitemap deployed
✓ Robots.txt deployed
...
```

### Step 4: Verify Success

When complete, you'll see:
```
========================================
Deployment Summary
========================================
Files verified: 6 / 6
Project path: /path/to/terbit-calculator
Backup path: /path/to/terbit-calculator_backup_20260511_120000

✓ All files deployed successfully!
```

### Step 5: Next Steps

After successful deployment, run these commands:

```bash
# Navigate to project
cd /path/to/terbit-calculator

# Install dependencies (if needed)
npm install

# Build the project
npm run build

# Test locally
npm run preview

# Then deploy to production
# (Follow your normal deployment process)
```

---

## Troubleshooting

### Issue: "Project path not provided"
**Solution:** Provide the full path to your terbit-calculator project
```bash
./DEPLOY_SEO.sh /full/path/to/terbit-calculator
```

### Issue: "Project path does not exist"
**Solution:** Verify the path is correct
```bash
# Check if path exists
ls -la /path/to/terbit-calculator

# Find the project
find ~ -name "terbit-calculator" -type d
```

### Issue: "Permission denied" (Linux/Mac)
**Solution:** Make the script executable
```bash
chmod +x DEPLOY_SEO.sh
```

### Issue: "Files failed to deploy"
**Solution:** Check the backup and try again
```bash
# Restore from backup
rm -rf /path/to/terbit-calculator
mv /path/to/terbit-calculator_backup_* /path/to/terbit-calculator

# Try deployment again
./DEPLOY_SEO.sh /path/to/terbit-calculator
```

### Issue: "npm run build" fails
**Solution:** Install dependencies first
```bash
npm install
npm run build
```

### Issue: "Schema not showing in DevTools"
**Solution:** Clear browser cache and rebuild
```bash
npm run build
npm run preview
# Then clear browser cache (Ctrl+Shift+Delete)
```

---

## Verification Steps

After deployment, verify everything is working:

### 1. Check Files Exist
```bash
# Linux/Mac
ls -la /path/to/terbit-calculator/client/src/lib/
ls -la /path/to/terbit-calculator/public/

# Windows
dir C:\path\to\terbit-calculator\client\src\lib\
dir C:\path\to\terbit-calculator\public\
```

### 2. Build and Test
```bash
cd /path/to/terbit-calculator
npm install
npm run build
npm run preview
```

### 3. Check Meta Tags
1. Open browser to `http://localhost:3000`
2. Right-click → Inspect → Head section
3. Look for:
   - `<title>` tags
   - `<meta name="description">`
   - `<meta property="og:*">`
   - `<script type="application/ld+json">`

### 4. Validate Schema
1. Visit [Schema.org Validator](https://validator.schema.org/)
2. Enter: `http://localhost:3000/financial/mortgage`
3. Should show Tool schema + BreadcrumbList

### 5. Check Sitemaps
```bash
# Check sitemap exists
cat /path/to/terbit-calculator/public/sitemap.xml | head -20

# Check robots.txt exists
cat /path/to/terbit-calculator/public/robots.txt
```

---

## Backup & Recovery

### Automatic Backup

The deployment script automatically creates a backup before making changes:

```
terbit-calculator_backup_20260511_120000/
```

### Restore from Backup

If something goes wrong:

**Linux/Mac:**
```bash
# Remove current project
rm -rf /path/to/terbit-calculator

# Restore from backup
mv /path/to/terbit-calculator_backup_* /path/to/terbit-calculator

# Verify
ls -la /path/to/terbit-calculator
```

**Windows:**
```batch
REM Remove current project
rmdir /s /q C:\path\to\terbit-calculator

REM Restore from backup (rename backup folder)
ren C:\path\to\terbit-calculator_backup_* terbit-calculator

REM Verify
dir C:\path\to\terbit-calculator
```

---

## File Locations After Deployment

After successful deployment, files will be in:

```
terbit-calculator/
├── client/
│   └── src/
│       └── lib/
│           ├── seo-metadata.ts          ← NEW
│           ├── seo-schema.ts            ← NEW
│           ├── language-config.ts       ← NEW
│           └── internal-linking.ts      ← NEW
├── public/
│   ├── sitemap.xml                      ← NEW
│   ├── sitemap-index.xml                ← NEW
│   ├── sitemap-multilingual.xml         ← NEW
│   └── robots.txt                       ← NEW
├── .htaccess                            ← NEW
└── ... (existing files)
```

---

## Next Steps After Deployment

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Test Locally**
   ```bash
   npm run preview
   ```

3. **Validate SEO**
   - Visit [Schema.org Validator](https://validator.schema.org/)
   - Visit [Google Rich Results Test](https://search.google.com/test/rich-results)
   - Visit [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

4. **Deploy to Production**
   - Follow your normal deployment process
   - Submit sitemap to Google Search Console
   - Monitor indexing status

5. **Monitor Performance**
   - Check Google Search Console daily for first week
   - Monitor keyword rankings
   - Track organic traffic

---

## Support & Documentation

For detailed information, see:
- `SEO_IMPLEMENTATION_SUMMARY.md` - Project overview
- `SEO_IMPLEMENTATION_GUIDE.md` - Implementation details
- `PHASE_7_TESTING_VERIFICATION.md` - Testing procedures
- `PHASE_8_DEPLOYMENT_GUIDE.md` - Production deployment

---

## FAQ

**Q: Will this overwrite my existing files?**
A: No. The script creates a backup first and only adds new files. Existing files are not modified.

**Q: Can I run this multiple times?**
A: Yes, it's safe to run multiple times. It will overwrite the deployed files with the latest versions.

**Q: What if the script fails?**
A: A backup is automatically created. You can restore from it and try again.

**Q: Do I need to restart my server?**
A: No, but you should rebuild the project (`npm run build`) after deployment.

**Q: How long does deployment take?**
A: Usually 30 seconds to 2 minutes depending on system speed.

**Q: Can I use this on a remote server?**
A: Yes, if you have SSH access. Use the Linux/Mac script or Node.js script.

---

## Success Indicators

After deployment, you should see:

✅ All 6 files deployed successfully  
✅ No errors in the deployment log  
✅ Backup created successfully  
✅ Project builds without errors  
✅ Meta tags visible in DevTools  
✅ Schema markup validated  
✅ Sitemaps accessible  

---

**Ready to deploy? Run the appropriate script for your operating system!**

For questions or issues, refer to the troubleshooting section above or check the documentation files.
