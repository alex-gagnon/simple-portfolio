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

const renderHeader = () =>
    render(
        <MockTheme>
            <Header />
        </MockTheme>,
    );

test('logo links are named "Home"', () => {
    renderHeader();
    const homeLinks = screen.getAllByRole('link', { name: 'Home' });
    expect(homeLinks.length).toBeGreaterThanOrEqual(1);
    homeLinks.forEach((link) => expect(link).toHaveAttribute('href', '/'));
    expect(screen.queryByRole('link', { name: /logo/i })).not.toBeInTheDocument();
});

describe('hover effects toggle', () => {
    afterEach(() => vi.restoreAllMocks());

    test('is shown and labelled on devices that can hover', () => {
        renderHeader();
        expect(screen.getByTestId('toggleHoverTheme')).toHaveAccessibleName('Disable hover effects');
    });

    test('is hidden with CSS on touch-only devices, where hover effects never apply', () => {
        // A CSS media query rather than JS, so the prerendered markup is the same on every device.
        renderHeader();
        const toggle = screen.getByTestId('toggleHoverTheme');
        const css = [...document.querySelectorAll('style')].map((s) => s.textContent).join('');
        const hiddenOnTouch = [...toggle.classList].some((cls) =>
            css.includes(`@media (hover: none) and (pointer: coarse){.${cls}{display:none;}}`),
        );
        expect(hiddenOnTouch).toBe(true);
    });
});
