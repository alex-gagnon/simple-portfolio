import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { RevealSection } from './RevealSection';
import { MockTheme } from '../../../MockTheme';

describe('RevealSection', () => {
    const originalRect = Element.prototype.getBoundingClientRect;
    afterEach(() => {
        Element.prototype.getBoundingClientRect = originalRect;
    });

    test('renders children', () => {
        render(
            <MockTheme>
                <RevealSection>
                    <p>Hello</p>
                </RevealSection>
            </MockTheme>,
        );
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });

    test('renders with a custom component type', () => {
        render(
            <MockTheme>
                <RevealSection component="section">
                    <span>content</span>
                </RevealSection>
            </MockTheme>,
        );
        expect(screen.getByText('content').closest('section')).toHaveAttribute('data-reveal', '');
    });

    test('server markup is visible: no hidden state and no inline opacity', () => {
        const html = renderToString(
            <MockTheme>
                <RevealSection delay={80}>
                    <p>Prerendered</p>
                </RevealSection>
            </MockTheme>,
        );
        expect(html).toContain('data-reveal=""');
        expect(html).not.toMatch(/opacity\s*:\s*0/);
        expect(html).not.toMatch(/visibility\s*:\s*hidden/);
    });

    test('content on screen stays shown after mounting', () => {
        render(
            <MockTheme>
                <RevealSection>
                    <p>On screen</p>
                </RevealSection>
            </MockTheme>,
        );
        expect(screen.getByText('On screen').parentElement).toHaveAttribute('data-reveal', '');
    });

    test('content below the fold waits to animate in, keeping its own sx', () => {
        Element.prototype.getBoundingClientRect = () => ({ top: 5000 }) as DOMRect;
        render(
            <MockTheme>
                <RevealSection sx={{ height: '100%' }}>
                    <p>Below</p>
                </RevealSection>
            </MockTheme>,
        );
        const el = screen.getByText('Below').parentElement!;
        expect(el).toHaveAttribute('data-reveal', 'hidden');
        expect(getComputedStyle(el).height).toBe('100%');
    });
});
