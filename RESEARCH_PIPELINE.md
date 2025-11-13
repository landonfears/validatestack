# ValidateStack Research Pipeline

## Overview

This document defines the **automated data gathering methodology** for SaaS idea validation. The pipeline automates data collection while you manually approve the evaluation logic until it's perfected.

## Development Philosophy

```
┌─────────────────────┐
│ 1. Automated Data   │  ← Build this first
│    Collection       │     (Week 1-2)
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│ 2. Manual Review    │  ← You approve/refine
│    & Approval       │     (Validations 1-50)
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│ 3. Automated        │  ← Codify expertise
│    Evaluation       │     (After patterns emerge)
└─────────────────────┘
```

## Data Collection Requirements

### Input: User's SaaS Idea
```typescript
{
  idea_description: "AI-powered project management for remote teams",
  target_market: "Remote software teams, 10-50 people" // optional
}
```

### Output: Raw Research Data
Four parallel data collection streams that run simultaneously.

---

## 1. Market Analysis Data

### Data Points to Collect

#### A. Market Size Estimation
**Sources**:
- Google Trends API (free) - Trend data over time
- Google Keyword Planner (free with ads account) - Search volumes
- Statista API (optional, $49/mo) - Market research reports

**Collection Logic**:
```typescript
async function gatherMarketData(idea: string) {
  // Extract primary keywords from idea
  const keywords = extractKeywords(idea);
  // e.g., ["AI project management", "remote team tools", "task management"]

  // Parallel API calls
  const [trendsData, searchVolumes, relatedQueries] = await Promise.all([
    googleTrends.interestOverTime(keywords),
    keywordPlanner.getSearchVolume(keywords),
    googleTrends.relatedQueries(keywords)
  ]);

  return {
    primary_keywords: keywords,
    search_volume_monthly: searchVolumes.total,
    trend_direction: trendsData.slope, // growing/declining/stable
    trend_interest: trendsData.averageInterest, // 0-100
    related_searches: relatedQueries.top10,
    market_size_proxy: estimateMarketSize(searchVolumes) // Custom heuristic
  };
}
```

**Heuristic for Market Size** (You'll refine this):
```typescript
function estimateMarketSize(searchVolume: number): {
  size: number;      // USD
  confidence: string; // low/medium/high
} {
  // Initial heuristic (you'll approve/adjust):
  // 10K searches/mo ≈ $1M-5M market
  // 100K searches/mo ≈ $10M-50M market
  // 1M searches/mo ≈ $100M-500M market

  const sizeEstimate = searchVolume * 100; // $100 per monthly search

  return {
    size: sizeEstimate,
    confidence: searchVolume > 50000 ? 'high' :
                searchVolume > 10000 ? 'medium' : 'low'
  };
}
```

**Your Manual Approval**:
- Review first 20 market size estimates
- Adjust multiplier (currently 100x)
- Refine confidence thresholds

---

## 2. Competitor Analysis Data

### Data Points to Collect

#### A. Competitor Discovery
**Sources**:
- Product Hunt API (free) - Live products
- Indie Hackers (scraping) - Bootstrapped competitors
- YC Company Directory (scraping) - VC-backed competitors
- App Store / Chrome Store APIs (free) - Mobile/browser apps
- Google Search API (SerpAPI, $50/mo) - Top search results

**Collection Logic**:
```typescript
async function discoverCompetitors(idea: string, keywords: string[]) {
  // Build search queries
  const queries = [
    ...keywords,
    ...keywords.map(k => `${k} tool`),
    ...keywords.map(k => `${k} software`),
    ...keywords.map(k => `${k} app`)
  ];

  // Parallel competitor discovery
  const [phProducts, googleResults, appStoreApps, chromeApps] = await Promise.all([
    productHunt.search(queries),
    serpApi.search(queries),
    appStore.search(keywords),
    chromeStore.search(keywords)
  ]);

  // Deduplicate and rank
  const competitors = deduplicateCompetitors([
    ...phProducts,
    ...googleResults,
    ...appStoreApps,
    ...chromeApps
  ]);

  return competitors.slice(0, 20); // Top 20 competitors
}
```

#### B. Competitor Details Collection
For each discovered competitor, gather:

**Sources**:
- Crunchbase API ($29/mo) - Funding, employee count
- BuiltWith API ($295/mo, but has free tier) - Tech stack
- SimilarWeb API (free tier: 3 queries/day) - Traffic estimates
- LinkedIn API (scraping) - Employee count
- Twitter API (free tier v2) - Social following
- GitHub API (free) - Open source activity

**Collection Logic**:
```typescript
async function analyzeCompetitor(competitor: string) {
  const [funding, traffic, social, tech] = await Promise.all([
    crunchbase.getCompany(competitor),
    similarWeb.getTraffic(competitor),
    getSocialMetrics(competitor),
    builtWith.getTechStack(competitor)
  ]);

  return {
    name: competitor,
    funding: {
      total_raised: funding?.totalFunding || 0,
      last_round: funding?.lastRound,
      investors: funding?.investors || []
    },
    traction: {
      monthly_visits: traffic?.visits || 0,
      employees: funding?.employees || 0,
      twitter_followers: social?.twitter || 0,
      github_stars: social?.github || 0
    },
    tech_stack: tech?.technologies || [],
    estimated_revenue: estimateRevenue(traffic, funding) // Heuristic
  };
}
```

**Revenue Estimation Heuristic** (You'll refine):
```typescript
function estimateRevenue(traffic: number, funding: any) {
  // SaaS revenue rough estimate:
  // Monthly visits × 0.5% conversion × $50 average price × 12 months

  const annualRevenue = traffic * 0.005 * 50 * 12;

  // Adjust based on funding (funded companies may be burning)
  const hasFunding = funding?.totalFunding > 0;
  const confidence = hasFunding ? 'medium' : 'low';

  return {
    estimated_arr: annualRevenue,
    confidence,
    method: 'traffic_conversion_heuristic'
  };
}
```

**Your Manual Approval**:
- Review competitor lists for accuracy
- Verify revenue estimates against known data
- Adjust conversion rate (currently 0.5%)

---

## 3. SEO Analysis Data

### Data Points to Collect

**Sources**:
- Moz API (free tier: 10 queries/mo) - Domain authority, keyword difficulty
- Ahrefs API ($99/mo lite) - Backlinks, keyword rankings
- Google Search Console API (free, but requires site verification)
- SerpAPI ($50/mo) - SERP analysis

**Collection Logic**:
```typescript
async function evaluateSEO(keywords: string[]) {
  const seoData = await Promise.all(
    keywords.map(async (keyword) => {
      const [difficulty, serp, volume] = await Promise.all([
        moz.getKeywordDifficulty(keyword),
        serpApi.getSERP(keyword),
        keywordPlanner.getVolume(keyword)
      ]);

      return {
        keyword,
        search_volume: volume.monthly,
        difficulty: difficulty.score, // 0-100
        competition: serp.paidResults.length,
        top_domains: serp.organicResults.slice(0, 10).map(r => r.domain),
        opportunity_score: calculateOpportunity(volume.monthly, difficulty.score)
      };
    })
  );

  return seoData;
}
```

**SEO Opportunity Scoring** (You'll refine):
```typescript
function calculateOpportunity(volume: number, difficulty: number): number {
  // Score 0-10: High volume + low difficulty = good opportunity
  // Formula: (log(volume) * 2) - (difficulty / 10)

  const volumeScore = Math.min(Math.log10(volume) * 2, 10);
  const difficultyPenalty = difficulty / 10;
  const score = Math.max(0, volumeScore - difficultyPenalty);

  return Math.round(score * 10) / 10; // Round to 1 decimal
}
```

**Your Manual Approval**:
- Review keyword difficulty scores
- Validate opportunity calculations
- Adjust formula weights

---

## 4. Risk Assessment Data

### Data Points to Collect

**Sources**:
- Stack Overflow API (free) - Technical complexity indicators
- GitHub API (free) - Available libraries/frameworks
- Product Hunt API (free) - Launch patterns
- Your own expertise database - Pattern matching

**Collection Logic**:
```typescript
async function assessRisks(idea: string, marketData: any, competitors: any[]) {
  // Technical Complexity
  const techKeywords = extractTechKeywords(idea);
  const techComplexity = await assessTechnicalComplexity(techKeywords);

  // Market Saturation
  const saturation = calculateSaturation(competitors, marketData);

  // Funding Requirements
  const fundingNeeded = estimateFundingNeeded(techComplexity, competitors);

  // Time to Revenue
  const ttr = estimateTimeToRevenue(techComplexity, saturation);

  // Success Probability
  const successProb = calculateSuccessProbability({
    saturation,
    techComplexity,
    marketGrowth: marketData.trend_direction
  });

  return {
    technical_complexity: techComplexity.level, // LOW/MEDIUM/HIGH
    technical_risks: techComplexity.risks,
    market_saturation: saturation.level, // LOW/MEDIUM/HIGH/VERY_HIGH
    funding_required: fundingNeeded,
    time_to_revenue_months: ttr,
    success_probability: successProb, // 0-100
    key_risks: identifyKeyRisks(/* all data */)
  };
}
```

**Market Saturation Calculation** (You'll refine):
```typescript
function calculateSaturation(competitors: any[], marketData: any) {
  const competitorCount = competitors.length;
  const fundedCompetitors = competitors.filter(c => c.funding.total_raised > 0).length;
  const largeCompetitors = competitors.filter(c => c.traction.employees > 50).length;

  // Saturation heuristic
  let level: string;
  if (competitorCount < 5) level = 'LOW';
  else if (competitorCount < 15) level = 'MEDIUM';
  else if (competitorCount < 30) level = 'HIGH';
  else level = 'VERY_HIGH';

  // Adjust for funded competition
  if (fundedCompetitors > 3 && level === 'MEDIUM') level = 'HIGH';
  if (largeCompetitors > 2 && level === 'HIGH') level = 'VERY_HIGH';

  return {
    level,
    competitor_count: competitorCount,
    funded_competitors: fundedCompetitors,
    large_competitors: largeCompetitors
  };
}
```

**Success Probability Formula** (You'll refine):
```typescript
function calculateSuccessProbability(factors: {
  saturation: { level: string };
  techComplexity: { level: string };
  marketGrowth: string;
}): number {
  // Base probability
  let prob = 50;

  // Market saturation penalty
  const saturationPenalty = {
    'LOW': 0,
    'MEDIUM': -10,
    'HIGH': -20,
    'VERY_HIGH': -30
  };
  prob += saturationPenalty[factors.saturation.level] || 0;

  // Tech complexity penalty
  const complexityPenalty = {
    'LOW': 10,
    'MEDIUM': 0,
    'HIGH': -15
  };
  prob += complexityPenalty[factors.techComplexity.level] || 0;

  // Market growth bonus
  if (factors.marketGrowth === 'growing') prob += 15;
  if (factors.marketGrowth === 'declining') prob -= 20;

  return Math.max(5, Math.min(95, prob)); // Clamp between 5-95%
}
```

**Your Manual Approval**:
- Review saturation thresholds
- Validate success probability scores
- Adjust penalty/bonus weights

---

## Manual Review & Approval Workflow

### Phase 1: Initial Implementation (Week 1-2)
**Goal**: Build automated data collection

```typescript
// All functions return RAW data
// No evaluation logic yet - just collection
const rawData = {
  market: await gatherMarketData(idea),
  competitors: await discoverCompetitors(idea),
  seo: await evaluateSEO(keywords),
  risks: await assessRisks(idea)
};

// Save to database for your review
await db.validations.create({
  status: 'awaiting_manual_review',
  raw_data: rawData
});
```

### Phase 2: Manual Review Dashboard (Week 2-3)
**Goal**: You review and approve/reject methodologies

Build a simple admin panel:
```
┌────────────────────────────────────────┐
│ Validation #1                          │
│ Idea: "AI project management"          │
├────────────────────────────────────────┤
│ Market Data:                           │
│ - Search volume: 8,100/mo              │
│ - Estimated market: $810K              │
│                                        │
│ ✅ Approve  ❌ Reject  ✏️ Adjust       │
│                                        │
│ If reject: Why?                        │
│ [ ] Search volume seems wrong          │
│ [ ] Market size calculation off        │
│ [ ] Missing key data points            │
│                                        │
│ Adjustment:                            │
│ Market size multiplier: [100] → [150]  │
├────────────────────────────────────────┤
│ Competitor Analysis:                   │
│ Found 12 competitors:                  │
│ 1. Asana ($1.4B funding)              │
│ 2. Monday.com ($900M funding)         │
│ ... (show all)                        │
│                                        │
│ ✅ List looks good                     │
│ ❌ Missing: ClickUp, Notion           │
│                                        │
│ Add competitor: [           ] [Add]    │
└────────────────────────────────────────┘
```

Track your decisions:
```typescript
const review = {
  validation_id: "val_123",
  reviewer: "landon",
  decisions: [
    {
      category: "market_size",
      approved: false,
      adjustment: { multiplier: 100 → 150 },
      reason: "Underestimating B2B SaaS pricing"
    },
    {
      category: "competitors",
      approved: false,
      manual_additions: ["ClickUp", "Notion"],
      reason: "Missed obvious competitors"
    }
  ],
  final_approval: false
};
```

### Phase 3: Pattern Recognition (Validations 20-50)
After ~20 manual reviews, patterns emerge:

```typescript
// Analysis of your corrections
const patterns = {
  market_size: {
    original_multiplier: 100,
    avg_your_adjustment: 150,
    recommendation: "Update default to 150"
  },
  competitors: {
    sources_missing_count: {
      'ClickUp': 12, // You added manually 12 times
      'Notion': 8,   // You added manually 8 times
    },
    recommendation: "Add direct competitor database"
  },
  seo_opportunity: {
    formula_accuracy: 0.65, // 65% of your approvals
    common_adjustments: "Reduce difficulty penalty",
    recommendation: "Adjust difficulty weight from /10 to /15"
  }
};
```

### Phase 4: Codify Expertise (Validations 50+)
Update algorithms based on patterns:

```typescript
// Before (based on your corrections)
function estimateMarketSize(searchVolume: number) {
  return searchVolume * 150; // Updated from 100
}

// Add manual competitor database
const KNOWN_COMPETITORS = {
  'project management': ['Asana', 'Monday', 'ClickUp', 'Notion', 'Linear'],
  'crm': ['Salesforce', 'HubSpot', 'Pipedrive'],
  // ... built from your reviews
};

// Improved SEO scoring
function calculateOpportunity(volume: number, difficulty: number) {
  const volumeScore = Math.log10(volume) * 2;
  const difficultyPenalty = difficulty / 15; // Reduced from /10
  return volumeScore - difficultyPenalty;
}
```

### Phase 5: Full Automation (Validation 100+)
Once accuracy is high (>90% approval rate):

```typescript
const validation = await runFullValidation(idea);

if (validation.confidence_score > 0.85) {
  // Auto-approve and send to user
  await sendReport(validation);
} else {
  // Still flag for manual review
  await flagForReview(validation, "Low confidence");
}
```

---

## Implementation Priority

### Week 1-2: Core Data Collection
1. ✅ Google Trends integration
2. ✅ Keyword Planner integration
3. ✅ Product Hunt API
4. ✅ Basic competitor scraping (Google search)
5. ✅ Moz keyword difficulty (free tier)

**Output**: Raw data collection working

### Week 3: Manual Review Dashboard
1. ✅ Admin panel UI
2. ✅ Data review interface
3. ✅ Approval/rejection tracking
4. ✅ Adjustment recording

**Output**: You can review and refine

### Week 4+: Expand Data Sources
1. Crunchbase integration
2. SimilarWeb integration
3. More competitor sources
4. Enhanced SEO analysis

**Output**: More comprehensive data

---

## Cost Breakdown (APIs)

### Free Tier Strategy (Month 1-3)
- Google Trends: Free
- Keyword Planner: Free (need Google Ads account)
- Product Hunt API: Free
- Moz API: Free (10 queries/mo)
- GitHub API: Free
- Twitter API: Free (v2)

**Total: $0/month** (very limited data)

### Starter Tier (Month 4+)
- Above free services: $0
- Crunchbase API: $29/mo
- SerpAPI: $50/mo
- Ahrefs Lite: $99/mo (optional)

**Total: $79-178/month**

### Scale Tier (Month 6+)
- Above services: $79
- SimilarWeb: $149/mo
- BuiltWith: $295/mo
- Enhanced quotas

**Total: $523/month**

**Target**: Stay on free tier for first 50 validations (manual reviews). Upgrade as you automate and scale.

---

## Questions for You

1. **API Budget**: Start with free tier only, or invest $79/mo for richer data from day 1?

2. **Data Quality vs Speed**: Prefer comprehensive data (slower, more APIs) or fast data (fewer sources)?

3. **Manual Review Commitment**: Comfortable reviewing 20-50 validations manually to train the system?

4. **Heuristic Starting Points**: Do the formulas above seem reasonable as v1, or want to adjust before building?

5. **Competitor Database**: Should we seed a known competitor database for common categories, or discover everything fresh each time?

Let me know your preferences and I'll update the implementation plan accordingly!
