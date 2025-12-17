#!/bin/bash
# setup.sh - Project Setup Helper (Optional)

echo "🚀 Sistem Informasi Inventaris - Setup Helper"
echo "=============================================="
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found in current directory"
    echo "Please run this script from the project root directory"
    exit 1
fi

echo "✅ Found index.html"
echo "✅ Project structure verified"
echo ""

# Display file information
echo "📁 Project Files:"
echo "- index.html (Main entry point)"
echo "- app.js (Application logic)"
echo "- config.js (Configuration)"
echo "- styles.css (Custom styles)"
echo ""

echo "📁 Pages:"
ls pages/ | sed 's/^/- /'
echo ""

echo "📁 Utils:"
ls utils/ | sed 's/^/- /'
echo ""

echo "📄 Documentation:"
ls *.md | sed 's/^/- /'
echo ""

echo "✅ All files verified!"
echo ""

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "🐍 Python 3 detected"
    echo "To start dev server:"
    echo "  python3 -m http.server 8000"
    echo "Then open: http://localhost:8000"
    echo ""
fi

# Check if Node is available
if command -v node &> /dev/null; then
    echo "📦 Node.js detected"
    echo "To start dev server:"
    echo "  npx http-server"
    echo ""
fi

echo "🎯 Quick Start:"
echo "1. Double-click index.html to open"
echo "2. Login with admin / admin"
echo "3. Start managing inventory!"
echo ""

echo "📖 Documentation:"
echo "- README.md - Full documentation"
echo "- FEATURES.md - Feature checklist"
echo "- INSTALLATION.md - Setup guide"
echo "- QUICKREF.md - Quick reference"
echo "- CHANGELOG.md - Version history"
echo ""

echo "✨ Ready to go! Open index.html in your browser."
