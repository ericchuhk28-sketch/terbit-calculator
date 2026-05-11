@echo off
REM Terbit Calculator - Automated SEO Deployment Script (Windows)
REM Usage: DEPLOY_SEO.bat C:\path\to\terbit-calculator

setlocal enabledelayedexpansion

if "%~1"=="" (
    echo Error: Project path not provided
    echo Usage: DEPLOY_SEO.bat C:\path\to\terbit-calculator
    exit /b 1
)

set PROJECT_PATH=%~1
set SCRIPT_DIR=%~dp0

if not exist "%PROJECT_PATH%" (
    echo Error: Project path does not exist: %PROJECT_PATH%
    exit /b 1
)

echo.
echo ========================================
echo Terbit Calculator - SEO Deployment
echo ========================================
echo.

REM Phase 1: Backup
echo [Phase 1] Creating backup...
for /f "tokens=2-4 delims=/ " %%a in ('date /t') do (set mydate=%%c%%a%%b)
for /f "tokens=1-2 delims=/:" %%a in ('time /t') do (set mytime=%%a%%b)
set BACKUP_DIR=%PROJECT_PATH%_backup_%mydate%_%mytime%

xcopy "%PROJECT_PATH%" "%BACKUP_DIR%" /E /I /Y >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [OK] Backup created: %BACKUP_DIR%
) else (
    echo [ERROR] Backup failed
    exit /b 1
)
echo.

REM Phase 2: Create directory structure
echo [Phase 2] Creating directory structure...
if not exist "%PROJECT_PATH%\client\src\lib" mkdir "%PROJECT_PATH%\client\src\lib"
if not exist "%PROJECT_PATH%\public" mkdir "%PROJECT_PATH%\public"
echo [OK] Directories created
echo.

REM Phase 3: Deploy code files
echo [Phase 3] Deploying code libraries...

if exist "%SCRIPT_DIR%SEO_METADATA_LIBRARY.ts" (
    copy "%SCRIPT_DIR%SEO_METADATA_LIBRARY.ts" "%PROJECT_PATH%\client\src\lib\seo-metadata.ts" >nul
    echo [OK] SEO metadata library deployed
) else (
    echo [ERROR] SEO_METADATA_LIBRARY.ts not found
)

if exist "%SCRIPT_DIR%SEO_SCHEMA_GENERATOR.ts" (
    copy "%SCRIPT_DIR%SEO_SCHEMA_GENERATOR.ts" "%PROJECT_PATH%\client\src\lib\seo-schema.ts" >nul
    echo [OK] SEO schema generator deployed
) else (
    echo [ERROR] SEO_SCHEMA_GENERATOR.ts not found
)

if exist "%SCRIPT_DIR%LANGUAGE_CONFIG.ts" (
    copy "%SCRIPT_DIR%LANGUAGE_CONFIG.ts" "%PROJECT_PATH%\client\src\lib\language-config.ts" >nul
    echo [OK] Language configuration deployed
) else (
    echo [ERROR] LANGUAGE_CONFIG.ts not found
)

if exist "%SCRIPT_DIR%INTERNAL_LINKING_STRATEGY.ts" (
    copy "%SCRIPT_DIR%INTERNAL_LINKING_STRATEGY.ts" "%PROJECT_PATH%\client\src\lib\internal-linking.ts" >nul
    echo [OK] Internal linking strategy deployed
) else (
    echo [ERROR] INTERNAL_LINKING_STRATEGY.ts not found
)
echo.

REM Phase 4: Deploy configuration files
echo [Phase 4] Deploying configuration files...

if exist "%SCRIPT_DIR%sitemap.xml" (
    copy "%SCRIPT_DIR%sitemap.xml" "%PROJECT_PATH%\public\sitemap.xml" >nul
    echo [OK] Sitemap deployed
) else (
    echo [ERROR] sitemap.xml not found
)

if exist "%SCRIPT_DIR%sitemap-index.xml" (
    copy "%SCRIPT_DIR%sitemap-index.xml" "%PROJECT_PATH%\public\sitemap-index.xml" >nul
    echo [OK] Sitemap index deployed
) else (
    echo [ERROR] sitemap-index.xml not found
)

if exist "%SCRIPT_DIR%MULTILINGUAL_SITEMAP.xml" (
    copy "%SCRIPT_DIR%MULTILINGUAL_SITEMAP.xml" "%PROJECT_PATH%\public\sitemap-multilingual.xml" >nul
    echo [OK] Multi-language sitemap deployed
) else (
    echo [ERROR] MULTILINGUAL_SITEMAP.xml not found
)

if exist "%SCRIPT_DIR%robots.txt" (
    copy "%SCRIPT_DIR%robots.txt" "%PROJECT_PATH%\public\robots.txt" >nul
    echo [OK] Robots.txt deployed
) else (
    echo [ERROR] robots.txt not found
)

if exist "%SCRIPT_DIR%.htaccess" (
    copy "%SCRIPT_DIR%.htaccess" "%PROJECT_PATH%\.htaccess" >nul
    echo [OK] .htaccess deployed
) else (
    echo [ERROR] .htaccess not found
)
echo.

REM Phase 5: Verify deployment
echo [Phase 5] Verifying deployment...

set VERIFIED=0

if exist "%PROJECT_PATH%\client\src\lib\seo-metadata.ts" (
    echo [OK] seo-metadata.ts
    set /a VERIFIED+=1
) else (
    echo [ERROR] seo-metadata.ts - NOT FOUND
)

if exist "%PROJECT_PATH%\client\src\lib\seo-schema.ts" (
    echo [OK] seo-schema.ts
    set /a VERIFIED+=1
) else (
    echo [ERROR] seo-schema.ts - NOT FOUND
)

if exist "%PROJECT_PATH%\client\src\lib\language-config.ts" (
    echo [OK] language-config.ts
    set /a VERIFIED+=1
) else (
    echo [ERROR] language-config.ts - NOT FOUND
)

if exist "%PROJECT_PATH%\client\src\lib\internal-linking.ts" (
    echo [OK] internal-linking.ts
    set /a VERIFIED+=1
) else (
    echo [ERROR] internal-linking.ts - NOT FOUND
)

if exist "%PROJECT_PATH%\public\sitemap.xml" (
    echo [OK] sitemap.xml
    set /a VERIFIED+=1
) else (
    echo [ERROR] sitemap.xml - NOT FOUND
)

if exist "%PROJECT_PATH%\public\robots.txt" (
    echo [OK] robots.txt
    set /a VERIFIED+=1
) else (
    echo [ERROR] robots.txt - NOT FOUND
)

echo.
echo ========================================
echo Deployment Summary
echo ========================================
echo Files verified: %VERIFIED% / 6
echo Project path: %PROJECT_PATH%
echo Backup path: %BACKUP_DIR%
echo.

if %VERIFIED% EQU 6 (
    echo [SUCCESS] All files deployed successfully!
    echo.
    echo Next steps:
    echo 1. cd %PROJECT_PATH%
    echo 2. npm install (if needed)
    echo 3. npm run build
    echo 4. npm run preview (to test locally)
    echo 5. Deploy to production
    echo.
    echo Testing:
    echo - Visit: https://terbit-calculator.com/financial/mortgage
    echo - Check DevTools ^> Head section for meta tags and schema
    echo - Validate at: https://validator.schema.org/
    echo.
    exit /b 0
) else (
    echo [ERROR] Some files failed to deploy
    echo Check backup at: %BACKUP_DIR%
    exit /b 1
)
