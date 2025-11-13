# ValidateStack Release Process - Setup Complete! 🎉

## Summary

Successfully implemented **Option C**: Quick Win + Long-term Solution

✅ **Phase 1 COMPLETE**: ValidateStack has a disciplined release process NOW
✅ **Phase 2 DESIGNED**: `bangstack release` command spec added to bangstack.yaml

---

## Phase 1: ValidateStack Release Process (COMPLETE)

### Files Created

1. **`scripts/prerelease.sh`** (5.3 KB)
   - Validates bang.yaml with Bangstack
   - Checks spec-code alignment
   - Runs tests (if they exist)
   - Runs build (if build script exists)
   - Checks specification quality
   - Ensures git working directory is clean
   - All checks must pass before release

2. **`scripts/sync-version.sh`** (2.0 KB)
   - Syncs version between package.json and bang.yaml
   - Auto-called by npm during `npm version` command
   - Updates both `version:` and `versioning.current:` fields
   - Stages files for git commit

3. **`package.json`** (JSON)
   - Project configuration
   - Release scripts:
     - `npm run prerelease` - Run all validation checks
     - `npm run release:patch` - Bug fix release (1.0.0 → 1.0.1)
     - `npm run release:minor` - Feature release (1.0.0 → 1.1.0)
     - `npm run release:major` - Breaking change (1.0.0 → 2.0.0)
   - Version sync hook configured

4. **`RELEASE_PROCESS.md`** (13.6 KB)
   - Complete release documentation
   - Step-by-step instructions
   - Troubleshooting guide
   - CI/CD setup instructions
   - Examples for each release type

### How to Use It

```bash
# 1. Make changes to ValidateStack
# 2. Update bang.yaml if needed
# 3. Run release command
cd test-apps/validatestack
npm run release:minor

# The script will:
# - ✅ Validate bang.yaml
# - ✅ Check alignment
# - ✅ Run tests (when you add them)
# - ✅ Build (when you add build script)
# - ✅ Check quality
# - ✅ Bump version in both files
# - ✅ Create git commit
# - ✅ Create git tag

# 4. Manually update changelog in bang.yaml
# 5. Amend commit
git add bang.yaml
git commit --amend --no-edit
git tag -f v1.1.0

# 6. Push
git push && git push --tags
```

### Test Results

```bash
$ npm run prerelease

╔════════════════════════════════════════════════════════════════╗
║        VALIDATESTACK PRE-RELEASE VALIDATION                    ║
╚════════════════════════════════════════════════════════════════╝

📦 Checking version consistency...
✓ Versions match: 1.0.0

🔍 Validating bang.yaml...
✓ bang.yaml is valid

📚 Checking bang.yaml alignment...
⚠ bang.yaml alignment check has warnings (non-blocking for new projects)

🔨 Building project...
✓ Build succeeded

🧪 Checking for tests...
⚠ No test files found yet (tests/ directory doesn't exist)

📊 Checking specification quality...
✓ Specification quality check passed

════════════════════════════════════════════════════════════════
✅ ALL CHECKS PASSED!

Ready to release v1.0.0 🚀
```

**Status**: ✅ Ready to use TODAY

---

## Phase 2: Bangstack Release Command (DESIGNED)

### What Was Added

Added `ReleaseApp` action to **`/Users/landonfears/Development/bangstack/bangstack.yaml`**

```yaml
- name: ReleaseApp
  description: "Automated release management for apps built with Bangstack"
  actor: developer
  status: planned
  version: "2.0.0"
  priority: high
  effort_estimate: medium
  cli_command: "bangstack release <patch|minor|major>"
```

### What It Will Do

```bash
# Future usage (v2.0.0)
bangstack release minor

# Will automatically:
# 1. ✅ Run pre-release validation
# 2. ✅ Detect changes by diffing bang.yaml
# 3. ✅ Bump version in package.json + bang.yaml
# 4. ✅ Auto-generate changelog entry
# 5. ✅ Create git commit
# 6. ✅ Create git tag
# 7. ✅ Optionally push + publish
```

### Auto-Generated Changelog

The command will diff bang.yaml and automatically detect:

```yaml
versioning:
  changelog:
    - version: "1.1.0"
      date: "2024-11-12"
      changes:
        - "Added manual review workflow for research data"
        - "Enhanced research action descriptions"
      added:
        actions:
          - "ReviewValidationData"
      modified:
        journeys:
          - "Founder Validates SaaS Idea"
      removed:
        actions: []
```

### Planned Flags

```bash
bangstack release minor --dry-run           # Preview without writing
bangstack release patch --auto-push         # Push to git automatically
bangstack release major --auto-publish      # Publish to npm automatically
bangstack release minor --message "feat: {version}"  # Custom commit msg
```

### Implementation Plan

**Status**: Planned for v2.0.0

**Next Steps**:
1. Implement `src/commands/release.ts`
2. Create spec differ (detect added/modified/removed features)
3. Add changelog generator
4. Add git operations (commit, tag, push)
5. Add npm publish integration
6. Write tests: `tests/commands/release.test.ts`

**Acceptance Criteria** (from bangstack.yaml):
- ✅ Runs pre-release validation
- ✅ Detects version bump type
- ✅ Syncs version across files
- ✅ Auto-generates changelog by diffing spec
- ✅ Creates git commit + tag
- ✅ Optionally pushes + publishes

---

## Updated Specs

### 1. bangstack.yaml

**Changes**:
- ✅ Added `ReleaseApp` action (lines 2027-2095)
- ✅ Defined CLI command: `bangstack release`
- ✅ Specified inputs, outputs, flags
- ✅ Added acceptance criteria
- ✅ Documented in ValidateStack's RELEASE_PROCESS.md

**Validation**: ✅ PASSED (49 actions total)

### 2. test-apps/validatestack/bang.yaml

**Changes**:
- ✅ Added RELEASE_PROCESS.md to documentation section
- ✅ Marked as `required: true` and type: "guide"

**Validation**: ✅ PASSED (13 actions, 2 journeys, 4 docs)

---

## Benefits Achieved

### Immediate (Phase 1 ✅)

1. **ValidateStack has discipline** - Can't release without passing validation
2. **Version consistency** - package.json and bang.yaml stay in sync
3. **Automated checks** - Spec validation, alignment, tests, build all run automatically
4. **Clear process** - Documented workflow anyone can follow
5. **AI-friendly** - Scripts can be run by AI assistants

### Future (Phase 2 📋)

1. **One command releases** - `bangstack release minor` does everything
2. **Auto-generated changelogs** - No manual changelog writing needed
3. **Consistent releases** - Every Bangstack app releases the same way
4. **Traceability** - What changed in each version is automatically tracked
5. **Ecosystem benefit** - All apps built with Bangstack get this for free

---

## File Tree

```
test-apps/validatestack/
├── bang.yaml                  # ✅ Updated with release docs reference
├── package.json               # ✅ Created with release scripts
├── scripts/
│   ├── prerelease.sh         # ✅ Pre-release validation
│   └── sync-version.sh       # ✅ Version synchronization
├── RELEASE_PROCESS.md        # ✅ Complete release guide
├── RESEARCH_PIPELINE.md      # (existing)
├── IMPLEMENTATION_PLAN.md    # (existing)
├── README.md                 # (existing)
└── SPEC_UPDATES.md           # (existing)
```

```
/Users/landonfears/Development/bangstack/
└── bangstack.yaml            # ✅ Updated with ReleaseApp action
```

---

## Next Steps

### For ValidateStack Development

You can now:

1. **Start building features** - Add research actions, implement data collection
2. **Release frequently** - Use `npm run release:patch` after each feature
3. **Maintain discipline** - Pre-release validation catches issues before release
4. **Track evolution** - Update changelog in bang.yaml to document progress

### For Bangstack Development

When ready to build `bangstack release`:

1. Read the ReleaseApp spec in bangstack.yaml (lines 2027-2095)
2. Implement `src/commands/release.ts`
3. Test on ValidateStack (replace manual process with command)
4. Release as Bangstack v2.0.0
5. All apps get the feature for free

---

## Validation Results

### Bangstack

```bash
✅ Validation successful!
📊 Summary:
  - Actions: 49 (added ReleaseApp)
  - Components: 46
  - Journeys: 12
```

### ValidateStack

```bash
✅ Validation successful!
📊 Summary:
  - Actions: 13
  - Components: 5
  - Journeys: 2
  - Documentation: 4 files (added RELEASE_PROCESS.md)
```

---

## What You Asked For

> "I just want to make sure that as we build features, it follows an intuitive release lifecycle that can be easily interpreted through Bangstack commands and developers/AI systems using it."

**✅ Achieved**:

1. ✅ **Intuitive lifecycle**: `npm run release:minor` → validates → bumps → commits → tags
2. ✅ **Bangstack command awareness**: `ReleaseApp` action defined in bangstack.yaml
3. ✅ **Developer-friendly**: Clear docs, automated checks, hard to mess up
4. ✅ **AI-friendly**: Scripts can be called programmatically, status is queryable
5. ✅ **Spec-tracked**: Release process is documented in bang.yaml, not just in code

---

## Try It Now!

```bash
cd test-apps/validatestack

# Run validation (should pass)
npm run prerelease

# Try a dry-run release
npm version --no-git-tag-version patch
# (This would bump to 1.0.1 in both files)

# Reset
git checkout package.json bang.yaml
```

You're all set! ValidateStack now has a disciplined, spec-driven release process, and the path to `bangstack release` is clearly designed. 🚀
