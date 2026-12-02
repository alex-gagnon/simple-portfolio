import React from 'react';
import { render, screen } from '@testing-library/react';
import { Highlights } from './Highlights';
import { MockTheme } from '../../../MockTheme';
import { HIGHLIGHTS } from '../../../data/highlights';

const renderHighlights = () =>
    render(
        <MockTheme>
            <Highlights />
        </MockTheme>,
    );

describe('Highlights', () => {
    it('renders the section heading', () => {
        renderHighlights();
        expect(screen.getByText('Highlights')).toBeInTheDocument();
    });

    it('renders all stat values', () => {
        renderHighlights();
        HIGHLIGHTS.forEach(({ stat }) => {
            expect(screen.getByText(stat)).toBeInTheDocument();
        });
    });

    it('renders all labels', () => {
        renderHighlights();
        HIGHLIGHTS.forEach(({ label }) => {
            expect(screen.getByText(label)).toBeInTheDocument();
        });
    });

    it('shows QE Marketplace adoption in place of deployment frequency, keeping four cards', () => {
        renderHighlights();
        expect(HIGHLIGHTS).toHaveLength(4);
        expect(screen.getByText('QE Marketplace Adoption')).toBeInTheDocument();
        expect(screen.getByText('30+')).toBeInTheDocument();
        expect(screen.getByText('engineers')).toBeInTheDocument();
        expect(screen.queryByText('Deployment Frequency')).not.toBeInTheDocument();
        expect(screen.queryByText('40%')).not.toBeInTheDocument();
    });

    it('mentions "30+ engineers" only once across the cards', () => {
        const mentions = HIGHLIGHTS.filter((c) => /30\+/.test(`${c.stat} ${c.detail}`));
        expect(mentions).toHaveLength(1);
    });
});
