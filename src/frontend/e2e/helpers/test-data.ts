/**
 * Test Data Helpers
 *
 * Factory functions for generating realistic test data for E2E tests.
 * Each function generates data that matches the model schema.
 */

export interface UserTestData {
  email?: string
  name?: string
  subscription_tier?: string
  created_at?: string
}

export interface ValidationTestData {
  target_market?: string
  status?: string
  report?: string
  recommendation?: string
  score?: number
  created_at?: string
  completed_at?: string
}

export interface MarketAnalysisTestData {
  market_size?: number
  growth_rate?: number
  search_volume?: number
  trends_data?: string
  willingness_to_pay?: string
}

export interface CompetitorAnalysisTestData {
  competitor_count?: number
  top_competitors?: string
  market_saturation?: string
  funding_levels?: string
  differentiation_score?: number
}

export interface SeoAnalysisTestData {
  primary_keywords?: string
  keyword_difficulty?: string
  opportunity_score?: number
  content_gap_analysis?: string
}

export interface RiskAssessmentTestData {
  technical_complexity?: string
  funding_required?: number
  time_to_revenue?: number
  success_probability?: number
  key_risks?: string
}

/**
 * Generate test data for User
 */
export function generateUserData(overrides?: Partial<UserTestData>): UserTestData {
  return {
    email: 'test-' + Date.now() + '@example.com',
    name: 'Test User ' + Date.now(),
    subscription_tier: 'test-subscription_tier',
    created_at: new Date().toISOString(),
    ...overrides,
  };
}

/**
 * Generate test data for Validation
 */
export function generateValidationData(overrides?: Partial<ValidationTestData>): ValidationTestData {
  return {
    target_market: 'test-target_market',
    status: 'test-status',
    report: '',
    recommendation: 'test-recommendation',
    score: Math.floor(Math.random() * 100),
    created_at: new Date().toISOString(),
    completed_at: new Date().toISOString(),
    ...overrides,
  };
}

/**
 * Generate test data for MarketAnalysis
 */
export function generateMarketAnalysisData(overrides?: Partial<MarketAnalysisTestData>): MarketAnalysisTestData {
  return {
    market_size: Math.floor(Math.random() * 100),
    growth_rate: Math.floor(Math.random() * 100),
    search_volume: Math.floor(Math.random() * 100),
    trends_data: '',
    willingness_to_pay: '',
    ...overrides,
  };
}

/**
 * Generate test data for CompetitorAnalysis
 */
export function generateCompetitorAnalysisData(overrides?: Partial<CompetitorAnalysisTestData>): CompetitorAnalysisTestData {
  return {
    competitor_count: Math.floor(Math.random() * 100),
    top_competitors: '',
    market_saturation: 'test-market_saturation',
    funding_levels: '',
    differentiation_score: Math.floor(Math.random() * 100),
    ...overrides,
  };
}

/**
 * Generate test data for SeoAnalysis
 */
export function generateSeoAnalysisData(overrides?: Partial<SeoAnalysisTestData>): SeoAnalysisTestData {
  return {
    primary_keywords: '',
    keyword_difficulty: 'test-keyword_difficulty',
    opportunity_score: Math.floor(Math.random() * 100),
    content_gap_analysis: '',
    ...overrides,
  };
}

/**
 * Generate test data for RiskAssessment
 */
export function generateRiskAssessmentData(overrides?: Partial<RiskAssessmentTestData>): RiskAssessmentTestData {
  return {
    technical_complexity: 'test-technical_complexity',
    funding_required: Math.floor(Math.random() * 100),
    time_to_revenue: Math.floor(Math.random() * 100),
    success_probability: Math.floor(Math.random() * 100),
    key_risks: '',
    ...overrides,
  };
}

/**
 * Generate a unique string with timestamp
 */
export function uniqueString(prefix: string = 'test'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(7)}`;
}

/**
 * Wait for a specific duration
 */
export async function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
