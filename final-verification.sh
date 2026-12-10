#!/bin/bash
set -e

echo "=== Final Verification ==="
echo ""

echo "1. TypeCheck..."
npm run type-check
echo "✓ TypeCheck passed"
echo ""

echo "2. Build..."
npm run build > /dev/null 2>&1
echo "✓ Build passed"
echo ""

echo "3. Desktop (1280px) band analysis..."
node test-bands-v3.js
echo ""

echo "4. Mobile (390px) viewport test..."
node test-mobile.js
echo ""

echo "5. Screenshots generated:"
echo "   - /tmp/desktop-1280.png"
echo "   - /tmp/mobile-390.png"
echo ""

echo "=== Verification Complete ===" 
echo ""
echo "Commit hash: $(git rev-parse HEAD)"
echo "SHA256 of out/index.html: $(sha256sum out/index.html | cut -d' ' -f1)"
