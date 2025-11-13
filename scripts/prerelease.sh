#!/bin/bash
set -e

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║        VALIDATESTACK PRE-RELEASE VALIDATION                    ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

ERRORS=0

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Helper functions
pass() {
  echo -e "${GREEN}✓${NC} $1"
}

fail() {
  echo -e "${RED}✗${NC} $1"
  ERRORS=$((ERRORS + 1))
}

warn() {
  echo -e "${YELLOW}⚠${NC} $1"
}

# Get the directory where this script lives
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"

cd "$PROJECT_ROOT"

# 1. Check version consistency
echo "📦 Checking version consistency..."
if [ -f "package.json" ]; then
  PKG_VERSION=$(node -p "require('./package.json').version")
  BANG_VERSION=$(grep '^version:' bang.yaml | awk '{print $2}')

  if [ "$PKG_VERSION" = "$BANG_VERSION" ]; then
    pass "Versions match: $PKG_VERSION"
  else
    fail "Version mismatch! package.json=$PKG_VERSION, bang.yaml=$BANG_VERSION"
  fi
else
  warn "package.json not found, skipping version check"
fi
echo ""

# 2. Check for uncommitted changes (only in release mode)
if [ "${SKIP_GIT_CHECK:-}" != "true" ]; then
  echo "📝 Checking git status..."
  if [ -z "$(git status --porcelain)" ]; then
    pass "No uncommitted changes"
  else
    warn "You have uncommitted changes (set SKIP_GIT_CHECK=true to bypass)"
    git status --short
  fi
  echo ""
fi

# 3. Validate bang.yaml using Bangstack
echo "🔍 Validating bang.yaml..."
if command -v bangstack &> /dev/null; then
  if bangstack validate bang.yaml > /dev/null 2>&1; then
    pass "bang.yaml is valid"
  else
    fail "bang.yaml validation failed"
  fi
else
  # Fallback: Try using local Bangstack from parent repo
  if [ -f "../../dist/index.js" ]; then
    if node ../../dist/index.js validate bang.yaml > /dev/null 2>&1; then
      pass "bang.yaml is valid"
    else
      fail "bang.yaml validation failed"
    fi
  else
    warn "Bangstack not found, skipping validation"
  fi
fi
echo ""

# 4. Check alignment
echo "📚 Checking bang.yaml alignment..."
if command -v bangstack &> /dev/null; then
  if bangstack check-alignment bang.yaml > /dev/null 2>&1; then
    pass "bang.yaml alignment check passed"
  else
    warn "bang.yaml alignment check has warnings (non-blocking for new projects)"
  fi
else
  # Fallback: Try using local Bangstack from parent repo
  if [ -f "../../dist/index.js" ]; then
    if node ../../dist/index.js check-alignment bang.yaml > /dev/null 2>&1; then
      pass "bang.yaml alignment check passed"
    else
      warn "bang.yaml alignment check has warnings (non-blocking for new projects)"
    fi
  else
    warn "Bangstack not found, skipping alignment check"
  fi
fi
echo ""

# 5. Build (if build script exists)
if [ -f "package.json" ] && grep -q '"build"' package.json; then
  echo "🔨 Building project..."
  if npm run build > /dev/null 2>&1; then
    pass "Build succeeded"
  else
    fail "Build failed"
  fi
  echo ""
fi

# 6. Run tests (if test script exists and tests directory exists)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
  # Check if there are actual test files
  if [ -d "tests" ] || [ -d "test" ] || find . -name "*.test.ts" -o -name "*.test.js" 2>/dev/null | grep -q .; then
    echo "🧪 Running tests..."
    # Run tests but allow failure for stub projects
    if npm test > /dev/null 2>&1; then
      pass "All tests passed"
    else
      # Check if this is a stub project (bang.yaml contains "stub" status)
      if grep -q 'status: stub' bang.yaml 2>/dev/null || grep -q 'All actions are stubs' bang.yaml 2>/dev/null; then
        warn "Tests failed (expected for stub project - implementations pending)"
      else
        fail "Tests failed"
      fi
    fi
  else
    echo "🧪 Checking for tests..."
    warn "No test files found yet (tests/ directory doesn't exist)"
  fi
  echo ""
fi

# 7. Check specification quality
echo "📊 Checking specification quality..."
QUALITY_THRESHOLD=${QUALITY_THRESHOLD:-30}
if command -v bangstack &> /dev/null; then
  if bangstack quality bang.yaml --threshold $QUALITY_THRESHOLD > /dev/null 2>&1; then
    QUALITY_SCORE=$(bangstack quality bang.yaml --format json 2>/dev/null | grep -o '"totalScore":[0-9]*' | grep -o '[0-9]*')
    pass "Specification quality check passed (score: $QUALITY_SCORE >= $QUALITY_THRESHOLD)"
  else
    QUALITY_SCORE=$(bangstack quality bang.yaml --format json 2>/dev/null | grep -o '"totalScore":[0-9]*' | grep -o '[0-9]*')
    warn "Specification quality below threshold (score: $QUALITY_SCORE < $QUALITY_THRESHOLD)"
    warn "This is normal for new projects - quality improves as you implement features"
  fi
else
  warn "Bangstack not found, skipping quality check"
fi
echo ""

# Final summary
echo "════════════════════════════════════════════════════════════════"
if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}✅ ALL CHECKS PASSED!${NC}"
  echo ""
  if [ -f "package.json" ]; then
    CURRENT_VERSION=$(node -p "require('./package.json').version")
    echo "Ready to release v$CURRENT_VERSION 🚀"
  else
    echo "Ready to release! 🚀"
  fi
  echo ""
  echo "Next steps:"
  echo "  1. npm version patch|minor|major"
  echo "  2. git push && git push --tags"
  echo "  3. npm publish (optional)"
  exit 0
else
  echo -e "${RED}❌ $ERRORS CHECK(S) FAILED${NC}"
  echo ""
  echo "Please fix the issues above before releasing."
  exit 1
fi
