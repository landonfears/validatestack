import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ValidateIdea from './pages/ValidateIdea';
import Results from './pages/Results';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <nav className="border-b px-6 py-4">
          <div className="flex gap-6 items-center">
            <Link to="/" className="font-semibold text-lg">ValidateStack</Link>
            <Link to="/validate" className="text-sm text-muted-foreground hover:text-foreground">
              Validate Idea
            </Link>
          </div>
        </nav>
        <main className="container mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/validate" element={<ValidateIdea />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
