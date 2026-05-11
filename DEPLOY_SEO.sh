#!/bin/bash

################################################################################
# Terbit Calculator - Automated SEO Deployment Script
# This script implements all SEO files into terbit-calculator.com project
# Usage: bash DEPLOY_SEO.sh /path/to/terbit-calculator
################################################################################

set -e  # Exit on error

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if project path is provided
if [ -z "$1" ]; then
    echo -e "${RED}Error: Project path not provided${NC}"
    echo "Usage: bash DEPLOY_SEO.sh /path/to/terbit-calculator"
    exit 1
fi

PROJECT_PATH="$1"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Verify project exists
if [ ! -d "$PROJECT_PATH" ]; then
    echo -e "${RED}Error: Project path does not exist: $PROJECT_PATH${NC}"
    exit 1
fi

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Terbit Calculator - SEO Deployment${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# ==================== PHASE 1: BACKUP ====================
echo -e "${YELLOW}[Phase 1] Creating backup...${NC}"
BACKUP_DIR="${PROJECT_PATH}_backup_$(date +%Y%m%d_%H%M%S)"
cp -r "$PROJECT_PATH" "$BACKUP_DIR"
echo -e "${GREEN}✓ Backup created: $BACKUP_DIR${NC}"
echo ""

# ==================== PHASE 2: CREATE DIRECTORY STRUCTURE ====================
echo -e "${YELLOW}[Phase 2] Creating directory structure...${NC}"

# Create lib directory if it doesn't exist
mkdir -p "$PROJECT_PATH/client/src/lib"
mkdir -p "$PROJECT_PATH/public"

echo -e "${GREEN}✓ Directories created${NC}"
echo ""

# ==================== PHASE 3: DEPLOY CODE FILES ====================
echo -e "${YELLOW}[Phase 3] Deploying code libraries...${NC}"

# Copy SEO metadata library
if [ -f "$SCRIPT_DIR/SEO_METADATA_LIBRARY.ts" ]; then
    cp "$SCRIPT_DIR/SEO_METADATA_LIBRARY.ts" "$PROJECT_PATH/client/src/lib/seo-metadata.ts"
    echo -e "${GREEN}✓ SEO metadata library deployed${NC}"
else
    echo -e "${RED}✗ SEO_METADATA_LIBRARY.ts not found${NC}"
fi

# Copy SEO schema generator
if [ -f "$SCRIPT_DIR/SEO_SCHEMA_GENERATOR.ts" ]; then
    cp "$SCRIPT_DIR/SEO_SCHEMA_GENERATOR.ts" "$PROJECT_PATH/client/src/lib/seo-schema.ts"
    echo -e "${GREEN}✓ SEO schema generator deployed${NC}"
else
    echo -e "${RED}✗ SEO_SCHEMA_GENERATOR.ts not found${NC}"
fi

# Copy language config
if [ -f "$SCRIPT_DIR/LANGUAGE_CONFIG.ts" ]; then
    cp "$SCRIPT_DIR/LANGUAGE_CONFIG.ts" "$PROJECT_PATH/client/src/lib/language-config.ts"
    echo -e "${GREEN}✓ Language configuration deployed${NC}"
else
    echo -e "${RED}✗ LANGUAGE_CONFIG.ts not found${NC}"
fi

# Copy internal linking strategy
if [ -f "$SCRIPT_DIR/INTERNAL_LINKING_STRATEGY.ts" ]; then
    cp "$SCRIPT_DIR/INTERNAL_LINKING_STRATEGY.ts" "$PROJECT_PATH/client/src/lib/internal-linking.ts"
    echo -e "${GREEN}✓ Internal linking strategy deployed${NC}"
else
    echo -e "${RED}✗ INTERNAL_LINKING_STRATEGY.ts not found${NC}"
fi

echo ""

# ==================== PHASE 4: DEPLOY CONFIGURATION FILES ====================
echo -e "${YELLOW}[Phase 4] Deploying configuration files...${NC}"

# Copy sitemap
if [ -f "$SCRIPT_DIR/sitemap.xml" ]; then
    cp "$SCRIPT_DIR/sitemap.xml" "$PROJECT_PATH/public/sitemap.xml"
    echo -e "${GREEN}✓ Sitemap deployed${NC}"
else
    echo -e "${RED}✗ sitemap.xml not found${NC}"
fi

# Copy sitemap index
if [ -f "$SCRIPT_DIR/sitemap-index.xml" ]; then
    cp "$SCRIPT_DIR/sitemap-index.xml" "$PROJECT_PATH/public/sitemap-index.xml"
    echo -e "${GREEN}✓ Sitemap index deployed${NC}"
else
    echo -e "${RED}✗ sitemap-index.xml not found${NC}"
fi

# Copy multi-language sitemap
if [ -f "$SCRIPT_DIR/MULTILINGUAL_SITEMAP.xml" ]; then
    cp "$SCRIPT_DIR/MULTILINGUAL_SITEMAP.xml" "$PROJECT_PATH/public/sitemap-multilingual.xml"
    echo -e "${GREEN}✓ Multi-language sitemap deployed${NC}"
else
    echo -e "${RED}✗ MULTILINGUAL_SITEMAP.xml not found${NC}"
fi

# Copy robots.txt
if [ -f "$SCRIPT_DIR/robots.txt" ]; then
    cp "$SCRIPT_DIR/robots.txt" "$PROJECT_PATH/public/robots.txt"
    echo -e "${GREEN}✓ Robots.txt deployed${NC}"
else
    echo -e "${RED}✗ robots.txt not found${NC}"
fi

# Copy .htaccess (if Apache)
if [ -f "$SCRIPT_DIR/.htaccess" ]; then
    cp "$SCRIPT_DIR/.htaccess" "$PROJECT_PATH/.htaccess"
    echo -e "${GREEN}✓ .htaccess deployed (Apache)${NC}"
else
    echo -e "${RED}✗ .htaccess not found${NC}"
fi

echo ""

# ==================== PHASE 5: VERIFY DEPLOYMENT ====================
echo -e "${YELLOW}[Phase 5] Verifying deployment...${NC}"

FILES_TO_CHECK=(
    "$PROJECT_PATH/client/src/lib/seo-metadata.ts"
    "$PROJECT_PATH/client/src/lib/seo-schema.ts"
    "$PROJECT_PATH/client/src/lib/language-config.ts"
    "$PROJECT_PATH/client/src/lib/internal-linking.ts"
    "$PROJECT_PATH/public/sitemap.xml"
    "$PROJECT_PATH/public/robots.txt"
)

VERIFIED=0
for file in "${FILES_TO_CHECK[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $(basename $file)${NC}"
        ((VERIFIED++))
    else
        echo -e "${RED}✗ $(basename $file) - NOT FOUND${NC}"
    fi
done

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Deployment Summary${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "Files verified: ${GREEN}$VERIFIED${NC} / 6"
echo -e "Project path: ${BLUE}$PROJECT_PATH${NC}"
echo -e "Backup path: ${BLUE}$BACKUP_DIR${NC}"
echo ""

if [ $VERIFIED -eq 6 ]; then
    echo -e "${GREEN}✓ All files deployed successfully!${NC}"
    echo ""
    echo -e "${YELLOW}Next steps:${NC}"
    echo "1. cd $PROJECT_PATH"
    echo "2. npm install (if needed)"
    echo "3. npm run build"
    echo "4. npm run preview (to test locally)"
    echo "5. Deploy to production"
    echo ""
    echo -e "${YELLOW}Testing:${NC}"
    echo "- Visit: https://terbit-calculator.com/financial/mortgage"
    echo "- Check DevTools → Head section for meta tags and schema"
    echo "- Validate at: https://validator.schema.org/"
    echo ""
    exit 0
else
    echo -e "${RED}✗ Some files failed to deploy. Check backup at: $BACKUP_DIR${NC}"
    exit 1
fi
