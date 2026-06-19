import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProjectList from './ProjectList';

const mockProjects = [
  {
    id: 1,
    title: 'Test Project 1',
    category: 'Web',
    description: 'A test project description',
    tags: ['React'],
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    icon: <span data-testid="icon">Icon</span>
  }
];

describe('ProjectList Component', () => {
  it('renders a list of projects correctly', () => {
    render(
      <BrowserRouter>
        <ProjectList projects={mockProjects} />
      </BrowserRouter>
    );

    expect(screen.getByText('Test Project 1')).toBeInTheDocument();
    expect(screen.getByText('Web')).toBeInTheDocument();
    expect(screen.getByText('A test project description')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });
});
