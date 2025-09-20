#!/bin/bash

echo "🚀 Updating packages for Vercel PDF generation..."

# Remove old packages
bun remove puppeteer @sparticuz/chromium puppeteer-core

# Install updated compatible versions
bun add @sparticuz/chromium@^131.0.0 puppeteer-core@^23.1.1 puppeteer@^24.22.0

echo "✅ Packages updated successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Commit and push your changes to trigger Vercel deployment"
echo "2. Check Vercel function logs if issues persist"
echo "3. Test PDF generation in production"
echo ""
echo "🔍 For debugging:"
echo "- Check Vercel function logs: vercel logs"
echo "- Monitor memory usage in Vercel dashboard"
echo "- Ensure functions have 30s timeout (configured in vercel.json)"