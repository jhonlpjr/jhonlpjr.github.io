import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App, { ProjectCard } from './App';
import { engineeringLabProjects } from '../data/engineering-lab';

describe('portfolio', () => {
  beforeEach(() => localStorage.clear());
  it('renders the main portfolio and navigation', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Software Engineer');
    expect(heading).toHaveTextContent('Software Architect');
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Engineering Lab' })).toHaveAttribute('href', '#lab');
  });

  it('maps every Engineering Lab project into the UI', () => {
    render(<App />);
    for (const project of engineeringLabProjects) expect(screen.getAllByText(project.name).length).toBeGreaterThan(0);
  });

  it('disables absent URLs without fake links', () => {
    const project = engineeringLabProjects.find(item => !item.demoUrl);
    expect(project).toBeDefined();
    render(<ProjectCard project={project!} />);
    expect(screen.getByText(/Live demo · Coming soon/i)).toHaveAttribute('aria-disabled', 'true');
    expect(screen.queryByRole('link', { name: /Live demo/i })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="#"]')).not.toBeInTheDocument();
  });

  it('switches the complete interface to Spanish and persists the locale', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Ingeniero de Software');
    expect(heading).toHaveTextContent('Arquitecto de Software');
    expect(screen.getByRole('link', { name: 'Experiencia' })).toHaveAttribute('href', '#experience');
    expect(screen.getByText(/Ingeniero de Software con 10 años de experiencia/i)).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'es');
    expect(localStorage.getItem('portfolio-locale')).toBe('es');
  });

  it('updates the architecture detail when a service node is selected', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Identity Node.js/i }));
    expect(screen.getAllByText('Identity and access boundary for the lab.').length).toBeGreaterThan(1);
    expect(screen.getAllByText('Node.js · TypeScript · Koa').length).toBeGreaterThan(1);
    expect(document.querySelectorAll('.active-edge').length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.flow-particle').length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.graph-node.dimmed').length).toBeGreaterThan(0);
  });

  it('highlights the complete downstream flow from a frontend demo', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Portfolio shell/i }));
    const activeEdges = document.querySelectorAll('.active-edge');
    expect(activeEdges.length).toBeGreaterThan(10);
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(activeEdges.length);
  });
});
