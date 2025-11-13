import { Link } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function Home() {
  return (
    <div className="p-8">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center py-16">
        <h1 className="text-5xl font-bold mb-6">
          Stop Wasting Months on Ideas Nobody Wants
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          ValidateStack analyzes market trends, competition, and demand to tell you if your SaaS idea
          is worth building—in minutes, not months.
        </p>
        <Link to="/validate">
          <Button size="lg" className="text-lg px-8 py-6">
            Validate My Idea (Free)
          </Button>
        </Link>
      </div>

      {/* Features Grid */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mb-16">
        <Card className="p-6">
          <div className="text-3xl mb-3">📊</div>
          <h3 className="text-lg font-semibold mb-2">Real Market Data</h3>
          <p className="text-sm text-muted-foreground">
            Analyze search volume, market size, and growth trends using Google Trends and other data sources.
          </p>
        </Card>

        <Card className="p-6">
          <div className="text-3xl mb-3">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Dual Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Understand both direct competitors (your solution) and indirect competitors (the problem space).
          </p>
        </Card>

        <Card className="p-6">
          <div className="text-3xl mb-3">💡</div>
          <h3 className="text-lg font-semibold mb-2">Actionable Insights</h3>
          <p className="text-sm text-muted-foreground">
            Get a clear BUILD/INVESTIGATE/PIVOT recommendation with specific next steps to take.
          </p>
        </Card>
      </div>

      {/* How It Works */}
      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start">
              <div className="text-2xl font-bold text-blue-600 mr-4">1</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Describe Your Idea</h3>
                <p className="text-muted-foreground">
                  Tell us what problem you're solving and who for. The more detail, the better.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start">
              <div className="text-2xl font-bold text-blue-600 mr-4">2</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">We Analyze the Market</h3>
                <p className="text-muted-foreground">
                  Our system gathers search trends, estimates market size, analyzes competition, and identifies opportunities.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start">
              <div className="text-2xl font-bold text-blue-600 mr-4">3</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Get Your Validation Report</h3>
                <p className="text-muted-foreground">
                  Receive a clear recommendation with market metrics, key findings, and specific next steps.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto text-center py-12 px-6 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">Ready to Validate Your Idea?</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Join founders who are making data-driven decisions about what to build.
        </p>
        <Link to="/validate">
          <Button size="lg" className="text-lg px-8 py-6">
            Get Started for Free
          </Button>
        </Link>
      </div>
    </div>
  );
}
