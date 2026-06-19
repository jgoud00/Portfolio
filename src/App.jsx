import React, { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './components/Home';
import ProjectDetails from './components/ProjectDetails';
import AdminPanel from './components/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';

// Navbar component that consumes ThemeContext
const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="glass-nav">
      <div className="container flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)', textDecoration: 'none', color: 'inherit' }}>
          Jaswanth<span className="text-gradient">.</span>
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="text-secondary hover-text" style={{ textDecoration: 'none' }}>Home</Link>
          {isAuthenticated ? (
             <Link to="/admin" className="text-secondary hover-text" style={{ textDecoration: 'none' }}>Admin</Link>
          ) : (
             <button onClick={() => setIsAuthenticated(true)} className="text-secondary hover-text" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Login</button>
          )}
          <button onClick={toggleTheme} className="glass-btn" style={{ padding: '0.5rem 1rem' }}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          {/* Background elements */}
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>

          <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <AdminPanel logout={() => setIsAuthenticated(false)} />
                </ProtectedRoute>
              } 
            />
          </Routes>

          {/* Footer */}
          <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <div className="container">
              <p>© {new Date().getFullYear()} Jaswanth. All rights reserved.</p>
            </div>
          </footer>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
