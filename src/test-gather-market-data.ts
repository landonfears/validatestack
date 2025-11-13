/**
 * Quick test script for GatherMarketData action
 * Run with: npx tsx test-gather-market-data.ts
 */

import { GatherMarketData } from './actions/GatherMarketData.js';
import { db } from './lib/db.js';

async function test() {
  console.log('🧪 Testing GatherMarketData action...\n');

  try {
    // Create a test validation record first
    const validation = await db.validation.create({
      data: {
        user_id: 'test-user',
        idea_description: 'AI-powered project management tool',
        target_market: 'remote teams',
        status: 'researching',
      },
    });

    console.log(`✅ Created test validation: ${validation.id}\n`);

    // Test the action
    const result = await GatherMarketData({
      validation_id: validation.id,
      keywords: ['project management software', 'AI project management'],
    });

    console.log('📊 Market Data Results:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Market Size: $${result.market_size?.toLocaleString() || 'N/A'}`);
    console.log(`Search Volume: ${result.search_volume?.toLocaleString() || 'N/A'} monthly searches`);
    console.log(`Growth Rate: ${result.growth_rate}%`);
    console.log(`Trend Direction: ${result.trend_direction}`);
    console.log(`\nRelated Queries: ${result.trends_data?.related_queries?.length || 0} found`);

    if (result.trends_data?.related_queries) {
      console.log('\nTop Related Queries:');
      result.trends_data.related_queries.slice(0, 5).forEach((q: any, i: number) => {
        console.log(`  ${i + 1}. ${q.query || q} (${q.value || 'N/A'})`);
      });
    }

    console.log('\n✅ Test passed! Market data gathered successfully.');

    // Clean up
    await db.marketAnalysis.deleteMany({ where: { validation_id: validation.id } });
    await db.validation.delete({ where: { id: validation.id } });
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
