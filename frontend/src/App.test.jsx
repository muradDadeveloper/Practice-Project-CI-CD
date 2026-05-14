// CI/CD Role: Verifies baseline UI structural integrity and state accessibility ahead of container build steps.
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

describe('App Component Tests', () => {
  it('renders application heading properly', () => {
    const testQueryClient = createTestQueryClient();
    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    expect(screen.getByText(/Premium Task Controller/i)).toBeInTheDocument();
    expect(screen.getByText(/Create New Task/i)).toBeInTheDocument();
  });
});
