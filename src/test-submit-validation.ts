/**
 * Test SubmitValidation with sophisticated keyword extraction and insights
 */

import { SubmitValidation } from './actions/SubmitValidation.js';
import { db } from './lib/db.js';

async function test() {
  console.log('🧪 Testing SubmitValidation with smart analysis...\n');

  try {
    const testIdea = `
      An AI-powered project management tool that helps remote teams
      prioritize tasks automatically. It analyzes your team's work patterns
      and suggests which tasks to tackle first to maximize productivity.
      Solves the problem of overwhelming task lists and poor prioritization.
    `;

    console.log('💡 Idea:', testIdea.trim());
    console.log('\n⏳ Analyzing... (this will take ~10 seconds)\n');

    const result = await SubmitValidation({
      idea_description: testIdea,
      target_market: 'remote teams',
    });

    console.log('✅ Validation Complete!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('📊 YOUR SOLUTION SPACE:');
    console.log(`  Keywords: ${result.analysis.your_solution.keywords.join(', ')}`);
    console.log(`  Market Size: $${result.analysis.your_solution.market_size?.toLocaleString() || 'N/A'}`);
    console.log(`  Search Volume: ${result.analysis.your_solution.search_volume?.toLocaleString() || 'N/A'}/month`);
    console.log(`  Trend: ${result.analysis.your_solution.trend} (${result.analysis.your_solution.growth_rate}%)`);

    if (result.analysis.problem_space) {
      console.log('\n🎯 PROBLEM SPACE (Indirect Competitors):');
      console.log(`  Keywords: ${result.analysis.problem_space.keywords.join(', ')}`);
      console.log(`  Market Size: $${result.analysis.problem_space.market_size?.toLocaleString() || 'N/A'}`);
      console.log(`  Search Volume: ${result.analysis.problem_space.search_volume?.toLocaleString() || 'N/A'}/month`);
      console.log(`  Trend: ${result.analysis.problem_space.trend}`);
    }

    console.log('\n💡 INSIGHTS:');
    console.log(`  Market Opportunity: ${result.analysis.insights.market_opportunity}`);
    console.log(`  Competition Level: ${result.analysis.insights.competition_level}`);
    console.log(`  Recommendation: ${result.analysis.insights.recommendation}`);

    console.log('\n📋 KEY FINDINGS:');
    result.analysis.insights.key_findings.forEach((finding: string, i: number) => {
      console.log(`  ${i + 1}. ${finding}`);
    });

    console.log('\n🎯 NEXT STEPS:');
    result.analysis.insights.next_steps.forEach((step: string, i: number) => {
      console.log(`  ${i + 1}. ${step}`);
    });

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`\n✅ Test passed! Validation ID: ${result.validation_id}\n`);

    // Clean up
    await db.marketAnalysis.deleteMany({ where: { validation_id: result.validation_id } });
    await db.validation.delete({ where: { id: result.validation_id } });
    console.log('🧹 Cleaned up test data');

  } catch (error: any) {
    console.error('\n❌ Test failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await db.$disconnect();
  }
}

test();
