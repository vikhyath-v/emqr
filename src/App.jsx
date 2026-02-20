import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LangProvider } from './context/LangContext';
import ThemeToggle from './components/ThemeToggle';
import LangSelector from './components/LangSelector';
import Home from './pages/Home';
import Generate from './pages/Generate';
import View from './pages/View';

export default function App() {
  return (
    <LangProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-surface antialiased transition-colors duration-300">
          <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
            <LangSelector />
            <ThemeToggle />
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generate" element={<Generate />} />
            <Route path="/view" element={<View />} />
          </Routes>
        </div>
      </ThemeProvider>
    </LangProvider>
  );
}
