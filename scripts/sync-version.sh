#!/bin/bash
# Sync version across package.json and bang.yaml
# Called automatically by npm during `npm version` command

set -e

# Get the directory where this script lives
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"

cd "$PROJECT_ROOT"

# Get version from package.json (npm has already updated it)
NEW_VERSION=$(node -p "require('./package.json').version")

echo "📦 Syncing version to $NEW_VERSION across all files..."

# Update bang.yaml
if [[ "$OSTYPE" == "darwin"* ]]; then
  # macOS
  sed -i '' "s/^version: .*/version: $NEW_VERSION/" bang.yaml

  # Also update versioning.current if it exists
  sed -i '' "s/current: \".*\"/current: \"$NEW_VERSION\"/" bang.yaml
else
  # Linux
  sed -i "s/^version: .*/version: $NEW_VERSION/" bang.yaml

  # Also update versioning.current if it exists
  sed -i "s/current: \".*\"/current: \"$NEW_VERSION\"/" bang.yaml
fi
echo "  ✓ bang.yaml"

# Update versioning.changelog in bang.yaml with new entry (basic)
# This creates a placeholder that can be manually filled in
CURRENT_DATE=$(date +%Y-%m-%d)
echo "  ⏳ Adding changelog entry..."

# Check if changelog section exists
if grep -q "changelog:" bang.yaml; then
  # Find the line number where changelog: appears
  # Insert a new entry after it
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS - Insert placeholder changelog entry
    # We'll just add a comment for now, user can manually update
    echo "  ℹ️  Remember to update changelog in bang.yaml"
  else
    echo "  ℹ️  Remember to update changelog in bang.yaml"
  fi
else
  echo "  ⚠️  No changelog section found in bang.yaml"
fi

# Stage the changes (npm version will commit them)
git add bang.yaml

echo "✅ Version synced to $NEW_VERSION"
echo ""
echo "📝 Next steps:"
echo "  1. Update changelog in bang.yaml (versioning.changelog)"
echo "  2. Complete git commit and tag (npm version handles this)"
echo "  3. Push: git push && git push --tags"
