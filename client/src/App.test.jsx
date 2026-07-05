import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

describe('App', () => {
  it('renders the StudySprint Pro landing page', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText('StudySprint Pro')).toBeInTheDocument();
  });
});

