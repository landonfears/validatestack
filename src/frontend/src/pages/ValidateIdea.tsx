import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function ValidateIdea() {
  const navigate = useNavigate();
  const [ideaDescription, setIdeaDescription] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/validations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idea_description: ideaDescription,
          target_market: targetMarket || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Validation failed');
      }

      const result = await response.json();

      // Navigate to results page with validation data
      navigate('/results', { state: { validation: result } });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const exampleIdeas = [
    "An AI-powered project management tool that helps remote teams prioritize tasks automatically",
    "A B2B SaaS platform for restaurants to manage inventory and reduce food waste",
    "A mobile app that connects freelance designers with small businesses for quick design projects"
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3">Validate Your SaaS Idea</h1>
        <p className="text-lg text-muted-foreground">
          Get actionable market insights in minutes. We analyze search trends, market size, competition,
          and provide clear next steps to help you decide if you should build, investigate further, or pivot.
        </p>
      </div>

      {error && (
        <Card className="p-4 mb-6 border-red-500 bg-red-50">
          <p className="text-red-700">{error}</p>
        </Card>
      )}

      <form onSubmit={handleSubmit}>
        <Card className="p-6 mb-6">
          <label className="block mb-4">
            <span className="text-sm font-semibold mb-2 block">
              Describe Your SaaS Idea <span className="text-red-500">*</span>
            </span>
            <textarea
              value={ideaDescription}
              onChange={(e) => setIdeaDescription(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[150px] bg-background text-foreground"
              placeholder="Be specific about what problem you're solving and who for. Include details like: What does your product do? What problem does it solve? Who is it for?"
              required
              minLength={10}
            />
            <span className="text-sm text-muted-foreground mt-1 block">
              The more detail you provide, the better insights we can give you.
            </span>
          </label>

          <label className="block mb-4">
            <span className="text-sm font-semibold mb-2 block">
              Target Market (Optional)
            </span>
            <input
              type="text"
              value={targetMarket}
              onChange={(e) => setTargetMarket(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-background text-foreground"
              placeholder="e.g., remote teams, small restaurants, freelance designers"
            />
            <span className="text-sm text-muted-foreground mt-1 block">
              If not provided, we'll infer it from your description.
            </span>
          </label>

          <Button
            type="submit"
            disabled={loading || ideaDescription.length < 10}
            className="w-full"
          >
            {loading ? 'Analyzing Your Idea...' : 'Validate My Idea'}
          </Button>

          {loading && (
            <p className="text-sm text-muted-foreground text-center mt-3">
              This usually takes 10-15 seconds. We're gathering market data and analyzing competition...
            </p>
          )}
        </Card>
      </form>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-3">Example Ideas</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Click an example to see how it works:
        </p>
        <ul className="space-y-3">
          {exampleIdeas.map((idea, index) => (
            <li key={index}>
              <button
                onClick={() => setIdeaDescription(idea)}
                className="text-left text-sm p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 w-full transition-colors"
              >
                {idea}
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6 mt-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <h3 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-gray-100">
          <span className="mr-2">💡</span> What You'll Get
        </h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li><strong>Market Size</strong> - Estimated opportunity based on search volume</li>
          <li><strong>Growth Trends</strong> - Is the market growing or declining?</li>
          <li><strong>Competition Analysis</strong> - Direct and indirect competitors</li>
          <li><strong>Clear Recommendation</strong> - BUILD, INVESTIGATE, or PIVOT</li>
          <li><strong>Actionable Next Steps</strong> - What to do next</li>
        </ul>
      </Card>
    </div>
  );
}
