# ValidateStack Spec Updates - Research Methodology Integration

## Summary

Updated `bang.yaml` to make it **the source of truth** for the research methodology and manual approval workflow, while keeping detailed implementation in `RESEARCH_PIPELINE.md`.

## Changes Made

### 1. Added Metadata Section (Lines 6-20)

```yaml
metadata:
  philosophy: "Prevent founders from wasting months building products nobody wants"
  development_approach: "Automated data collection → Manual approval → Gradual automation"
  slogan: "Find out if your SaaS idea is worth building - in 5 minutes"
  notes:
    - "Research methodology documented in RESEARCH_PIPELINE.md"
    - "Phase 1: Free tier APIs, manual evaluation (validations 1-50)"
    - "Phase 2: Paid APIs, semi-automated (validations 50-100)"
    - "Phase 3: Full automation when confidence > 85% (validations 100+)"
    - "Data sources evolve: Google Trends → Crunchbase → SimilarWeb → Full suite"
  tags:
    - "saas-validation"
    - "market-research"
    - "ai-powered"
    - "startup-tools"
```

**Why**: Declares the high-level development strategy in the spec itself. Makes the phased approach queryable.

---

### 2. Enhanced Research Action Descriptions

#### GatherMarketData
```yaml
description: "Collect market size and trends data from Google Trends, Keyword Planner.
Uses automated data collection with heuristics defined in RESEARCH_PIPELINE.md.
Results require manual approval until validation accuracy > 90%."
```

#### AnalyzeCompetitors
```yaml
description: "Research and analyze competitors via Product Hunt, Crunchbase, SerpAPI, App Stores.
Automated discovery with manual verification until competitor database is seeded.
See RESEARCH_PIPELINE.md for saturation scoring methodology."
```

#### EvaluateSeoOpportunity
```yaml
description: "Analyze SEO potential via Moz/Ahrefs keyword difficulty and opportunity scoring.
Automated calculation with manual approval to refine scoring formula (see RESEARCH_PIPELINE.md)."
```

#### AssessRisks
```yaml
description: "Evaluate risks, funding needs, and success probability using heuristics from market/competitor data.
Formula weights are manually tuned during Phase 1 (see RESEARCH_PIPELINE.md)."
```

**Why**: Each research action now explicitly states:
- Data sources used
- Reference to detailed methodology
- Manual approval requirement
- Link to RESEARCH_PIPELINE.md

---

### 3. Added New Action: ReviewValidationData

```yaml
- name: ReviewValidationData
  description: "Manual review and approval of automated research data (Phase 1).
  Admin reviews raw data, approves/rejects/adjusts methodology, provides feedback to train algorithms.
  Tracks corrections for pattern analysis."
  actor: admin
  inputs:
    - name: validation_id
      type: string
      required: true
    - name: raw_data
      type: json
      required: true
      description: "All collected research data before evaluation"
  outputs:
    - name: approved
      type: boolean
      required: true
    - name: adjustments
      type: json
      required: false
      description: "Any manual corrections made (e.g., multiplier changes, added competitors)"
    - name: feedback
      type: string
      required: false
      description: "Why adjustments were made - used to train automation"
    - name: confidence_score
      type: number
      required: false
      description: "How confident in automated methodology (0-1)"
  file_path: "src/actions/review-validation-data.ts"
  test_file: "tests/actions/review-validation-data.test.ts"
  protocol:
    type: http
    method: POST
    path: /api/admin/validations/:id/review
```

**Why**: Makes the manual approval workflow an explicit part of the system, not hidden in implementation. Tracks adjustments and feedback for training the automation.

---

### 4. Updated ResearchEngine Component

```yaml
- name: ResearchEngine
  description: "Data gathering and analysis pipeline with manual review workflow (Phase 1).
  Automated data collection from multiple APIs, manual approval to refine heuristics,
  gradual progression toward full automation. See RESEARCH_PIPELINE.md for methodology evolution."
  provides_actions:
    - GatherMarketData
    - AnalyzeCompetitors
    - EvaluateSeoOpportunity
    - AssessRisks
    - ReviewValidationData  # <-- Added
```

**Why**: Component description now reflects the phased development strategy. Added `ReviewValidationData` to its provided actions.

---

### 5. Added Manual Review Step to Journey

**New Step 7** (inserted between risk assessment and report generation):

```yaml
- step: 7
  component: ResearchEngine
  action: ReviewValidationData
  actor: admin
  description: "[Phase 1 only] Admin manually reviews all gathered data, approves/adjusts methodology,
  provides feedback to improve algorithms. Skipped in Phase 3 when automation confidence > 85%."
  condition: "validation_phase === 1 || confidence_score < 0.85"
  expect:
    approved: "boolean"
    adjustments: "json"
    feedback: "string"
```

**Original Step 7** (Generate Report) becomes **Step 8**:
```yaml
- step: 8
  component: ReportGenerator
  action: GenerateReport
  description: "AI generates comprehensive report using approved/adjusted data"  # <-- Updated
```

**Original Step 8** (Get Validation) becomes **Step 9**.

**Why**: The journey now explicitly shows:
- Manual approval happens before report generation
- It's conditional (Phase 1 or low confidence)
- Feedback loop for improving automation
- Clear path from manual → automated

---

### 6. Added Documentation Section

```yaml
documentation:
  - file: "RESEARCH_PIPELINE.md"
    type: "reference"
    required: true
    description: "Detailed research methodology, data sources, heuristics, and manual approval workflow"
    documents:
      - "GatherMarketData"
      - "AnalyzeCompetitors"
      - "EvaluateSeoOpportunity"
      - "AssessRisks"
      - "ReviewValidationData"
  - file: "IMPLEMENTATION_PLAN.md"
    type: "planning"
    description: "6-week implementation guide, API costs, revenue projections"
  - file: "README.md"
    type: "overview"
    description: "Project overview, features, tech stack, getting started"
```

**Why**: Creates a bidirectional link:
- Spec declares which docs exist
- Docs reference which actions they describe
- Validation can check doc-spec alignment
- RESEARCH_PIPELINE.md is marked as `required: true`

---

## Benefits

### ✅ bang.yaml is the Source of Truth

- Development strategy is **declared** in metadata
- Research methodology is **referenced** in action descriptions
- Manual approval workflow is **an explicit action**
- Journey shows **when** manual review happens
- Documentation links are **queryable**

### ✅ Methodology Can Evolve

- Update pricing tiers → Just change `subscription_tier` field
- Switch APIs → Update action descriptions + RESEARCH_PIPELINE.md
- Move to full automation → Change journey condition from Phase 1 → Phase 3
- Add new data sources → Add to action description + update pipeline doc

Bangstack validation ensures changes don't break the system:
- **Level 1**: Files still exist
- **Level 2**: HTTP endpoints still work
- **Level 3**: Action contracts validated
- **Level 4**: Journey flows tested

### ✅ No Schema Changes Required

All updates used existing schema features:
- `metadata` section (already existed)
- `.passthrough()` allows custom fields
- Action `description` fields enhanced
- Journey `condition` for phased rollout
- `documentation` section with `documents` links

### ✅ Implementation Flexibility

The spec declares:
- **WHAT** data to collect (market, competitors, SEO, risks)
- **WHO** performs actions (founder, admin)
- **WHEN** manual review happens (Phase 1 or low confidence)
- **WHERE** to find details (RESEARCH_PIPELINE.md)

Implementation decides:
- **HOW** to calculate market size (heuristics in RESEARCH_PIPELINE.md)
- **WHICH** APIs to use (Google Trends, Crunchbase, etc.)
- **HOW MUCH** each API costs (tracked in IMPLEMENTATION_PLAN.md)

---

## Validation Results

```bash
✅ Validation successful!
📊 Summary:
  - Actions: 13 (was 12, added ReviewValidationData)
  - Components: 5
  - Journeys: 2 (updated with 9 steps instead of 8)
  - Documentation: 3 files declared
```

**All checks passed!** The spec is valid and ready to use.

---

## Next Steps

You can now:

1. **Start building** - Use the spec to guide implementation
2. **Refine methodology** - Update RESEARCH_PIPELINE.md as you learn
3. **Track progress** - Manual reviews build data for automation
4. **Evolve gradually** - Move from Phase 1 → 2 → 3 without breaking changes

The spec will adapt with you, and Bangstack validation ensures nothing breaks along the way.
