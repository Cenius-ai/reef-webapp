#!/usr/bin/env bash
set -euo pipefail

echo "==> Installing Reef dependencies..."
cd "$(dirname "$0")"

npm install --no-audit --no-fund

echo ""
echo "==> Setup complete."
echo "    Run: npm run dev"
echo "    Then open http://localhost:3000"
