import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';

function renderApp(initialEntries: string[] = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('renders the hero product information and controls', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: /jordan/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play slideshow/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show royal blue jordan/i })).toBeInTheDocument();
  });

  it('exposes the category links with their respective routes', () => {
    renderApp();

    expect(screen.getByRole('link', { name: 'ALL CATG.' })).toHaveAttribute('href', '/category');
    expect(screen.getByRole('link', { name: 'MEN' })).toHaveAttribute('href', '/men');
    expect(screen.getByRole('link', { name: 'WOMEN' })).toHaveAttribute('href', '/women');
    expect(screen.getByRole('link', { name: 'KIDS' })).toHaveAttribute('href', '/kids');
    expect(screen.getByRole('link', { name: 'CUSTOMIZE' })).toHaveAttribute('href', '/customize');
  });

  it('navigates to a category page and back home', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('link', { name: 'MEN' }));
    expect(screen.getByRole('heading', { name: 'Men' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to home/i }));
    expect(screen.getByRole('heading', { name: /jordan/i })).toBeInTheDocument();
  });
});
