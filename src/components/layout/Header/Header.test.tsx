import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';
import { MockTheme } from '../../../MockTheme';

test('renders nav links', () => {
    render(
        <MockTheme>
            <Header />
        </MockTheme>,
    );
    expect(screen.getAllByText(/about/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/projects/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/web design/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/contact/i).length).toBeGreaterThanOrEqual(1);
});

test('mobile menu button reports its expanded state', () => {
    render(
        <MockTheme>
            <Header />
        </MockTheme>,
    );
    // jsdom applies the desktop media query, so the mobile-only button counts as hidden
    const button = screen.getByLabelText('Open navigation menu');
    expect(button).toHaveAttribute('aria-controls', 'menu-appbar');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
});
