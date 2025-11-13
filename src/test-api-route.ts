/**
 * Test the POST /api/validations API route
 */

async function test() {
  console.log('🧪 Testing POST /api/validations...\n');

  try {
    const testIdea = `
      An AI-powered project management tool that helps remote teams
      prioritize tasks automatically. It analyzes your team's work patterns
      and suggests which tasks to tackle first to maximize productivity.
      Solves the problem of overwhelming task lists and poor prioritization.
    `;

    console.log('💡 Sending validation request...\n');

    const response = await fetch('http://localhost:3001/api/validations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        idea_description: testIdea,
        target_market: 'remote teams',
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`HTTP ${response.status}: ${error}`);
    }

    const result = await response.json();

    console.log('✅ API Route Test Passed!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('📊 VALIDATION RESULT:\n');
    console.log(`Validation ID: ${result.validation_id}`);
    console.log(`Status: ${result.status}`);
    console.log(`\nRecommendation: ${result.analysis.insights.recommendation}`);
    console.log(`Market Opportunity: ${result.analysis.insights.market_opportunity}`);
    console.log(`Competition: ${result.analysis.insights.competition_level}`);
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  } catch (error: any) {
    console.error('\n❌ API Route Test Failed:', error.message);
    process.exit(1);
  }
}

test();
