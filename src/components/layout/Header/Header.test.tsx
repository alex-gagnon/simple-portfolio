import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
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

test('primary nav links sit in a navigation landmark labelled "Primary"', () => {
    renderHeader();
    // One for the desktop links and one for the phone menu button; CSS shows only one at a time.
    // (jsdom gives the CSS-hidden one no accessible name, so match on the label attribute.)
    const navs = screen
        .getAllByRole('navigation', { hidden: true })
        .filter((nav) => nav.getAttribute('aria-label') === 'Primary');
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(navs).toHaveLength(2);
    const desktop = navs.find((nav) => within(nav).queryByRole('link', { name: 'Projects', hidden: true }))!;
    for (const name of ['About', 'Projects', 'Experience', 'Web Design', 'Contact']) {
        expect(within(desktop).getByRole('link', { name, hidden: true })).toBeInTheDocument();
    }
    expect(within(navs.find((nav) => nav !== desktop)!).getByLabelText('Open navigation menu')).toBeInTheDocument();
});

describe('hover effects toggle', () => {
    afterEach(() => vi.restoreAllMocks());

    test('is shown and labelled on devices that can hover', () => {
        renderHeader();
        expect(screen.getByTestId('toggleHoverTheme')).toHaveAccessibleName('Disable hover effects');
    });

    test('uses a quiet motion icon rather than the "AI" sparkle', () => {
        renderHeader();
        const toggle = screen.getByTestId('toggleHoverTheme');
        expect(toggle.querySelector('[data-testid="AnimationIcon"]')).not.toBeNull();
        expect(toggle.querySelector('[data-testid="AutoAwesomeIcon"]')).toBeNull();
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
