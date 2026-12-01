import React from 'react';
import { render, screen } from '@testing-library/react';
import { FeaturedProject } from './FeaturedProject';
import { MockTheme } from '../../../MockTheme';
import { FEATURED_PROJECT } from '../../../data/projects';

const renderFeatured = () =>
    render(
        <MockTheme>
            <FeaturedProject {...FEATURED_PROJECT} />
        </MockTheme>,
    );

describe('FeaturedProject', () => {
    it('renders the title as a level-3 heading', () => {
        renderFeatured();
        expect(screen.getByRole('heading', { level: 3, name: FEATURED_PROJECT.title })).toBeInTheDocument();
    });

    it('renders every how-it-works step and result', () => {
        renderFeatured();
        FEATURED_PROJECT.howItWorks.forEach(({ label }) => {
            expect(screen.getByText(`${label}.`)).toBeInTheDocument();
        });
        FEATURED_PROJECT.results.forEach(({ stat }) => {
            expect(screen.getByText(stat)).toBeInTheDocument();
        });
    });

    it('links to the live app in a new tab', () => {
        renderFeatured();
        const link = screen.getByRole('link', { name: 'Try it live' });
        expect(link).toHaveAttribute('href', FEATURED_PROJECT.demo);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('shows a screenshot with alt text', () => {
        renderFeatured();
        expect(screen.getByAltText(`Screenshot of ${FEATURED_PROJECT.title}`)).toHaveAttribute(
            'src',
            FEATURED_PROJECT.image,
        );
    });
});
