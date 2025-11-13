# ValidateStack Release Process

This document describes the release process for ValidateStack, built with Bangstack.

## Quick Release Checklist

1. ✅ Ensure all tests pass: `npm test`
2. ✅ Run pre-release validation: `npm run prerelease`
3. ✅ Bump version: `npm run release:patch|minor|major`
4. ✅ Update changelog in `bang.yaml`
5. ✅ Push to GitHub: `git push && git push --tags`
6. ✅ Publish (optional): `npm publish`

## Version Synchronization (Automated)

ValidateStack maintains version consistency across **2 files**:
- `package.json` - npm package version
- `bang.yaml` - specification version

### How It Works

When you run `npm run release:patch|minor|major`:

1. **Pre-release validation runs** (`scripts/prerelease.sh`)
   - Validates `bang.yaml` with Bangstack
   - Checks spec-code alignment
   - Runs tests (if any exist)
   - Ensures git is clean

2. **npm updates package.json** automatically

3. **Triggers `version` hook** (`scripts/sync-version.sh`)
   - Updates `bang.yaml` version
   - Updates `versioning.current` in bang.yaml
   - Stages files for commit

4. **npm creates commit** with both files in sync

5. **npm creates git tag** (e.g., v1.0.1)

This ensures **versions never drift** between files.

## Pre-Release Validation

Run `npm run prerelease` before every release to validate:

✅ **Version Consistency** - package.json and bang.yaml match
✅ **Git Status** - Working directory is clean
✅ **Spec Validation** - bang.yaml validates with Bangstack
✅ **Alignment Check** - Spec-code alignment passes
✅ **Build** - Project builds successfully (if build script exists)
✅ **Tests** - All tests pass (if test script exists)
✅ **Quality Check** - Specification quality score meets threshold

### Skip Git Check (Development)

If you need to test prerelease with uncommitted changes:

```bash
SKIP_GIT_CHECK=true npm run prerelease
```

### Adjust Quality Threshold

The spec quality check defaults to a score of 30 (lenient for new projects). To adjust:

```bash
QUALITY_THRESHOLD=50 npm run prerelease
```

## Version Bumping

We provide convenience scripts that run validation automatically:

```bash
# Patch (1.0.0 → 1.0.1) - Bug fixes
npm run release:patch

# Minor (1.0.0 → 1.1.0) - New features
npm run release:minor

# Major (1.0.0 → 2.0.0) - Breaking changes
npm run release:major
```

Each command:
1. Runs `npm run prerelease` (all validation checks)
2. Bumps version in package.json and bang.yaml
3. Creates a git commit
4. Creates a git tag
5. Prints next steps

## Manual Version Bump (Advanced)

If you want more control:

```bash
# Run validation first
npm run prerelease

# Then bump version manually
npm version patch|minor|major -m "release: v%s - Brief description"
```

The `%s` is replaced with the new version number.

## Changelog Management

After running the release command, **manually update the changelog** in `bang.yaml`:

```yaml
versioning:
  current: "1.1.0"  # ← Updated automatically
  changelog:  # ← Update this manually
    - version: "1.1.0"
      date: "2024-11-12"
      changes:
        - "Added manual review workflow for research data"
        - "Enhanced research action descriptions with methodology links"
        - "Added ReviewValidationData action"
      added:
        actions:
          - "ReviewValidationData"
      modified:
        journeys:
          - "Founder Validates SaaS Idea"
```

Then amend the release commit:

```bash
git add bang.yaml
git commit --amend --no-edit
git tag -f v1.1.0  # Re-create tag on amended commit
```

## Example Release Flow

```bash
# 1. Ensure clean state
git status

# 2. Run quality checks (automatically via release script)
npm run release:minor

# Output:
# ✅ ALL CHECKS PASSED!
# Ready to release v1.1.0 🚀
# [Creates commit and tag automatically]

# 3. Update changelog in bang.yaml
# Edit versioning.changelog section manually

# 4. Amend commit with changelog
git add bang.yaml
git commit --amend --no-edit
git tag -f v1.1.0

# 5. Push to GitHub
git push && git push --tags

# 6. Publish to npm (optional)
npm publish
```

## Continuous Integration

Set up GitHub Actions to run validation on every push:

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run prerelease
```

## Development Workflow

### Daily Development
```bash
# Make changes to code
# Update bang.yaml if adding/modifying actions/journeys

# Check spec alignment periodically
bangstack check-alignment bang.yaml

# Run tests
npm test
```

### Feature Releases
- **Minor versions** (1.0.0 → 1.1.0): New research features, additional data sources
- **Patch versions** (1.0.0 → 1.0.1): Bug fixes, heuristic adjustments
- **Major versions** (1.0.0 → 2.0.0): Breaking changes to API or data models

### Phased Automation Strategy

ValidateStack follows a phased approach to automation:

- **v1.x.x** - Phase 1: Manual approval workflow (validations 1-50)
- **v2.x.x** - Phase 2: Semi-automated (validations 50-100)
- **v3.x.x** - Phase 3: Full automation (confidence > 85%)

Update `metadata.notes` in `bang.yaml` to track which phase you're in.

## Troubleshooting

### Pre-release validation fails

```bash
# Check specific issue
npm run prerelease

# Common fixes:
npm test              # Fix failing tests
npm run build         # Fix build errors
bangstack validate bang.yaml  # Fix spec issues
```

### Version mismatch

```bash
# Manually sync versions
# 1. Update package.json version
# 2. Run sync script
./scripts/sync-version.sh
```

### Git conflicts on release

```bash
# Reset and retry
git reset --hard HEAD~1
git tag -d v1.x.x
npm run release:patch  # Try again
```

## Future: Bangstack Release Command

This manual process will eventually be replaced by:

```bash
bangstack release patch|minor|major
```

This command will:
- Run all validation checks
- Sync versions automatically
- Generate changelog entries from spec diffs
- Create commits and tags
- Optionally push and publish

Until then, follow this documented process.

## Questions?

- Bangstack docs: https://github.com/anthropics/bangstack
- ValidateStack spec: `bang.yaml`
- Research methodology: `RESEARCH_PIPELINE.md`
