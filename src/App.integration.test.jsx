import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Integration', () => {
  it('renders Home and allows theme toggle', () => {
    render(<App />);

    // Verify we are on Home page
    expect(screen.getByText(/Digital Creator & Developer/i)).toBeInTheDocument();

    // Verify Theme toggle exists
    const themeToggle = screen.getByText(/Light|Dark/);
    expect(themeToggle).toBeInTheDocument();
  });
});
