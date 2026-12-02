import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Portfolio from './Portfolio';
import { MockTheme } from './MockTheme';

test('renders the site shell: header, main content area, and footer', () => {
    render(
        <MockTheme>
            <Portfolio />
        </MockTheme>,
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
});

const renderShell = () =>
    render(
        <MockTheme>
            <Portfolio />
        </MockTheme>,
    );

describe('skip link', () => {
    test('is the first focusable element and points at <main>', () => {
        renderShell();
        const skip = screen.getByRole('link', { name: 'Skip to content' });
        const main = screen.getByRole('main');
        expect(main).toHaveAttribute('id', 'main');
        expect(main).toHaveAttribute('tabindex', '-1');
        expect(skip).toHaveAttribute('href', '#main');
        const firstFocusable = document.querySelector('a[href], button, input, [tabindex]:not([tabindex="-1"])');
        expect(firstFocusable).toBe(skip);
    });

    test('moves focus to <main> without changing the URL hash', () => {
        renderShell();
        screen.getByRole('main').scrollIntoView = vi.fn();
        fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));
        expect(screen.getByRole('main')).toHaveFocus();
        expect(window.location.hash).toBe('');
    });
});
