import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App, { ProjectCard } from '../app/App';
import { engineeringLabProjects } from '../data/engineering-lab';
import { resolveCatalogFlow } from '../data/architecture-flows';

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
    expect(screen.getAllByText('Identity and access boundary backed by its own PostgreSQL database.').length).toBeGreaterThan(1);
    expect(screen.getAllByText('Node.js · TypeScript · Koa · PostgreSQL').length).toBeGreaterThan(1);
    expect(document.querySelectorAll('.active-edge').length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.flow-particle').length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.graph-node.dimmed').length).toBeGreaterThan(0);
  });

  it('highlights only the declared downstream flow from a frontend demo', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Catalog demo/i }));
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis','catalog-web-bff']);
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(4);
  });

  it('keeps Catalog Demo hover on the unambiguous default REST context', () => {
    render(<App />);
    fireEvent.mouseEnter(screen.getByRole('button', { name: /Catalog demo/i }));
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis','catalog-web-bff']);
    expect(activeEdgeIds()).not.toContain('catalog-web-bff-graphql');
  });

  it('switches Catalog Demo from its bounded REST flow to Product 360 composition', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Catalog demo/i }));
    expect(screen.getByRole('button', { name: /Catalog Explorer Current/i })).toHaveAttribute('aria-pressed', 'true');
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis','catalog-web-bff']);

    fireEvent.click(screen.getByRole('button', { name: /Product 360 Planned/i }));
    expect(activeEdgeIds()).toEqual(['bff-catalog','bff-inventory','bff-orders','catalog-web-bff-graphql']);
    expect(activeEdgeIds()).not.toContain('orders-rabbitmq');
    expect(screen.getByText(/combines Catalog product data, Inventory availability/i)).toBeInTheDocument();
    expect(document.querySelector('[data-edge-id="catalog-web-bff-graphql"]')).toHaveAttribute('data-relation', 'graphql');
    expect(document.querySelector('[data-edge-id="bff-inventory"]')).toHaveAttribute('data-relation', 'grpc');

    fireEvent.click(screen.getByRole('button', { name: /Catalog Explorer Current/i }));
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis','catalog-web-bff']);
  });

  it('does not create direct Product 360 frontend-to-service edges', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Catalog demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Product 360 Planned/i }));
    expect(document.querySelector('[data-edge-id="catalog-web-catalog"]')).not.toBeInTheDocument();
    expect(document.querySelector('[data-edge-id="catalog-web-orders"]')).not.toBeInTheDocument();
    expect(document.querySelector('[data-edge-id="catalog-web-inventory"]')).not.toBeInTheDocument();
  });

  it('replaces every active edge and animation when switching Catalog Demo contexts repeatedly', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Catalog demo/i }));
    const rest = screen.getByRole('button', { name: /Catalog Explorer Current/i });
    const graphql = screen.getByRole('button', { name: /Product 360 Planned/i });

    fireEvent.click(graphql);
    expect(activeEdgeIds()).toEqual(['bff-catalog','bff-inventory','bff-orders','catalog-web-bff-graphql']);
    expect(activeEdgeLabels()).toEqual(['GRAPHQL','HTTP','HTTP','gRPC'].sort());
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(4);

    fireEvent.click(rest);
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis','catalog-web-bff']);
    expect(activeEdgeLabels()).toEqual(['REST','HTTP','catalog_db','CACHE'].sort());
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(4);

    fireEvent.click(graphql);
    expect(activeEdgeIds()).toEqual(['bff-catalog','bff-inventory','bff-orders','catalog-web-bff-graphql']);
    expect(activeEdgeIds()).not.toContain('orders-rabbitmq');
  });

  it('resets Product 360 to the inactive base graph', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Catalog demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Product 360 Planned/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(activeEdgeIds()).toEqual([]);
    expect(document.querySelectorAll('.edge-label')).toHaveLength(0);
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(0);
    expect(document.querySelectorAll('.graph-node.dimmed')).toHaveLength(0);
  });

  it('keeps service event context within the flow originated by Orders', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Orders Java/i }));
    expect(activeEdgeIds()).toEqual(['bff-orders','orders-inventory','orders-pg','orders-rabbitmq','rabbitmq-analytics','rabbitmq-notifications']);
  });

  it('reconstructs infrastructure branches without crossing shared infrastructure', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Redis Cache/i }));
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-redis','catalog-web-bff']);

    fireEvent.click(screen.getByRole('button', { name: /PostgreSQL Data/i }));
    expect(activeEdgeIds()).toEqual(['analytics-pg','analytics-web-bff','bff-analytics','bff-catalog','bff-identity','bff-orders','catalog-pg','catalog-web-bff','identity-pg','identity-web-bff','inventory-pg','orders-inventory','orders-pg']);
    expect(activeEdgeIds()).not.toContain('catalog-redis');
    expect(activeEdgeIds()).not.toContain('orders-rabbitmq');
  });

  it('uses direct edges for hover and preserves a pinned selection on mouse leave', () => {
    render(<App />);
    const catalog = screen.getByRole('button', { name: /^Catalog \.NET/i });
    fireEvent.mouseEnter(catalog);
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis']);
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(0);
    fireEvent.click(catalog);
    fireEvent.mouseLeave(catalog);
    expect(activeEdgeIds()).toEqual(['bff-catalog','catalog-pg','catalog-redis']);
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(activeEdgeIds()).toEqual([]);
  });

  it('keeps the Analytics Web interactive flow separate from RabbitMQ', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Analytics web/i }));
    expect(activeEdgeIds()).toEqual(['analytics-pg','analytics-s3','analytics-web-bff','bff-analytics','s3-localstack']);
    expect(activeEdgeIds()).not.toContain('rabbitmq-analytics');
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(4);
  });

  it('shows notification delivery capabilities without expanding into Analytics', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Notifications Node.js/i }));
    expect(activeEdgeIds()).toEqual(['notifications-dynamodb','notifications-ses','rabbitmq-notifications']);
    expect(activeEdgeIds()).not.toContain('rabbitmq-analytics');
  });

  it('shows only concrete LocalStack capabilities', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /LocalStack AWS-compatible/i }));
    expect(activeEdgeIds()).toEqual(['analytics-s3','dynamodb-localstack','notifications-dynamodb','notifications-ses','s3-localstack','ses-localstack']);
    expect(activeEdgeIds()).not.toContain('rabbitmq-analytics');
  });

  it('treats Docker as runtime and never animates its relations', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Docker Runtime/i }));
    expect(activeEdgeIds()).toHaveLength(12);
    expect(activeEdgeIds().every(id => id.startsWith('docker-'))).toBe(true);
    expect(activeEdgeIds()).toContain('docker-backoffice');
    expect(activeEdgeIds()).not.toContain('docker-portfolio');
    expect(document.querySelectorAll('.flow-particle')).toHaveLength(0);
  });

  it('keeps catalog cards synchronized with the architecture model', () => {
    render(<App />);
    expect(screen.getAllByText(/NestJS · REST · GraphQL/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/PostgreSQL \+ pgvector · Redis · RabbitMQ · LocalStack/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/RabbitMQ · DynamoDB · SES/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/PostgreSQL \+ pgvector · S3 · RabbitMQ/i).length).toBeGreaterThan(0);
  });
});

describe('Catalog Demo flow resolver', () => {
  it('resolves Product 360 to its exact bounded nodes and edges', () => {
    const flow = resolveCatalogFlow('product-360');
    expect(flow.nodeIds).toEqual(['catalog-web','bff','catalog','orders','inventory']);
    expect(flow.edgeIds).toEqual(['catalog-web-bff-graphql','bff-catalog','bff-orders','bff-inventory']);
    expect(flow.nodeIds).not.toContain('rabbitmq');
    expect(flow.nodeIds).not.toContain('notifications');
    expect(flow.nodeIds).not.toContain('analytics');
  });

  it('keeps the REST context independent from Orders and Inventory', () => {
    const flow = resolveCatalogFlow('catalog-explorer');
    expect(flow.nodeIds).toEqual(['catalog-web','bff','catalog','pg','redis']);
    expect(flow.nodeIds).not.toContain('orders');
    expect(flow.nodeIds).not.toContain('inventory');
  });
});

function activeEdgeIds() {
  return Array.from(document.querySelectorAll('g:has(> .active-edge)'))
    .map(edge => edge.getAttribute('data-edge-id'))
    .filter((id): id is string => Boolean(id))
    .sort();
}

function activeEdgeLabels() {
  return Array.from(document.querySelectorAll('.edge-label'))
    .map(label => label.textContent ?? '')
    .sort();
}
