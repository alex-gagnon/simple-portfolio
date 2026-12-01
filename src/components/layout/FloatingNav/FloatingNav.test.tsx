import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { FloatingNav } from './FloatingNav';
import { MockTheme } from '../../../MockTheme';

const scrollPageTo = (y: number) =>
    act(() => {
        window.scrollY = y;
        window.dispatchEvent(new Event('scroll'));
    });

describe('FloatingNav', () => {
    afterEach(() => {
        window.scrollY = 0;
    });

    test('is hidden from keyboard and screen readers at the top of the page', () => {
        const { container } = render(
            <MockTheme>
                <FloatingNav />
            </MockTheme>,
        );
        expect(screen.queryByRole('button', { name: 'Scroll to top' })).toBeNull();
        const hidden = container.querySelector('button[aria-label="Scroll to top"]');
        expect(hidden).toHaveAttribute('aria-hidden', 'true');
        expect(hidden).toHaveAttribute('tabindex', '-1');
    });

    test('becomes a focusable button after scrolling down', () => {
        render(
            <MockTheme>
                <FloatingNav />
            </MockTheme>,
        );
        scrollPageTo(500);
        const button = screen.getByRole('button', { name: 'Scroll to top' });
        expect(button.tagName).toBe('BUTTON');
        expect(button).toHaveAttribute('tabindex', '0');
    });

    test('calls window.scrollTo on click', () => {
        const scrollTo = vi.fn();
        window.scrollTo = scrollTo;
        render(
            <MockTheme>
                <FloatingNav />
            </MockTheme>,
        );
        scrollPageTo(500);
        fireEvent.click(screen.getByRole('button', { name: 'Scroll to top' }));
        expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });
});
