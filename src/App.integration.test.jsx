import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Integration', () => {
  it('navigates to Home and allows Login for Admin access', () => {
    render(<App />);

    // Verify we are on Home page
    expect(screen.getByText(/Digital Creator & Developer/i)).toBeInTheDocument();

    // Click Login
    const loginButton = screen.getByText('Login');
    fireEvent.click(loginButton);

    // After login, 'Login' should change to 'Admin' link
    const adminLink = screen.getByText('Admin');
    expect(adminLink).toBeInTheDocument();

    // Click Admin link
    fireEvent.click(adminLink);

    // Verify we navigated to Admin Dashboard
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();

    // Verify Theme toggle exists
    const themeToggle = screen.getByText(/Light|Dark/);
    expect(themeToggle).toBeInTheDocument();
  });
});
