import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const validation = location.state?.validation;

  if (!validation) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3">No Results Found</h2>
          <p className="text-muted-foreground mb-4">
            We couldn't find any validation results. Please submit an idea first.
          </p>
          <Link to="/validate">
            <Button>Validate an Idea</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const { analysis } = validation;
  const { your_solution, problem_space, insights } = analysis;

  // Helper to get color for recommendation
  const getRecommendationColor = (rec: string) => {
    if (rec.includes('BUILD')) return 'bg-green-100 text-green-800 border-green-300';
    if (rec.includes('INVESTIGATE')) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  const getOpportunityColor = (opp: string) => {
    if (opp === 'High') return 'bg-green-500';
    if (opp === 'Medium') return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'growing') return '📈';
    if (trend === 'declining') return '📉';
    return '➡️';
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <Link to="/validate" className="text-blue-600 hover:underline text-sm">
          ← Validate Another Idea
        </Link>
      </div>

      {/* Recommendation Header */}
      <Card className={`p-6 mb-6 border-2 ${getRecommendationColor(insights.recommendation)}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{insights.recommendation}</h1>
            <div className="flex gap-3 items-center">
              <Badge className={getOpportunityColor(insights.market_opportunity)}>
                Market: {insights.market_opportunity}
              </Badge>
              <Badge variant="outline">
                {insights.competition_level}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Market Data Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Your Solution Space */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">🎯</span> Your Solution Space
          </h2>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-muted-foreground">Keywords</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {your_solution.keywords.map((kw: string, i: number) => (
                  <Badge key={i} variant="outline">{kw}</Badge>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <span className="text-sm text-muted-foreground">Market Size</span>
                <p className="text-2xl font-bold">
                  ${(your_solution.market_size / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Search Volume</span>
                <p className="text-2xl font-bold">
                  {your_solution.search_volume?.toLocaleString() || 'N/A'}
                  <span className="text-sm font-normal text-muted-foreground">/mo</span>
                </p>
              </div>
            </div>
            <div className="pt-2 border-t">
              <span className="text-sm text-muted-foreground">Trend</span>
              <p className="text-lg font-semibold">
                {getTrendIcon(your_solution.trend)} {your_solution.trend}{' '}
                <span className="text-sm">
                  ({your_solution.growth_rate > 0 ? '+' : ''}
                  {your_solution.growth_rate}%)
                </span>
              </p>
            </div>
          </div>
        </Card>

        {/* Problem Space */}
        {problem_space && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="mr-2">🔍</span> Problem Space
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              Indirect competitors solving the same problem differently
            </p>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-muted-foreground">Keywords</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {problem_space.keywords.map((kw: string, i: number) => (
                    <Badge key={i} variant="outline">{kw}</Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <span className="text-sm text-muted-foreground">Market Size</span>
                  <p className="text-2xl font-bold">
                    ${(problem_space.market_size / 1000000).toFixed(1)}M
                  </p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Search Volume</span>
                  <p className="text-2xl font-bold">
                    {problem_space.search_volume?.toLocaleString() || 'N/A'}
                    <span className="text-sm font-normal text-muted-foreground">/mo</span>
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t">
                <span className="text-sm text-muted-foreground">Trend</span>
                <p className="text-lg font-semibold">
                  {getTrendIcon(problem_space.trend)} {problem_space.trend}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Key Findings */}
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <span className="mr-2">💡</span> Key Findings
        </h2>
        <ul className="space-y-2">
          {insights.key_findings.map((finding: string, i: number) => (
            <li key={i} className="flex items-start">
              <span className="mr-2 mt-1">•</span>
              <span>{finding}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Next Steps */}
      <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <span className="mr-2">🎯</span> Recommended Next Steps
        </h2>
        <ol className="space-y-3">
          {insights.next_steps.map((step: string, i: number) => (
            <li key={i} className="flex items-start">
              <span className="mr-3 font-bold text-blue-600">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={() => navigate('/validate')} className="flex-1">
          Validate Another Idea
        </Button>
        <Button
          variant="outline"
          onClick={() => window.print()}
          className="flex-1"
        >
          Print / Save Report
        </Button>
      </div>

      {/* Footer Note */}
      <Card className="p-4 mt-6 border-gray-200">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> This validation is based on automated market research using Google Trends data.
          Results are estimates and should be validated with additional research and customer interviews.
          Market size is calculated using a heuristic of $100 per monthly search.
        </p>
      </Card>
    </div>
  );
}
