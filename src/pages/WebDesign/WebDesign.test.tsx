import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { WebDesign } from './WebDesign';
import { MockTheme } from '../../MockTheme';
import { WEB_DESIGN_SERVICES, WEB_DESIGN_SITES } from '../../data/webDesign';

const renderPage = () =>
    render(
        <MockTheme>
            <WebDesign />
        </MockTheme>,
    );

describe('WebDesign page', () => {
    it('has a single page-level heading and sets the document title', () => {
        renderPage();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
        expect(document.title).toMatch(/website design for small businesses/i);
    });

    it('shows every client site with plain-language features instead of the tech stack', () => {
        renderPage();
        WEB_DESIGN_SITES.forEach((site) => {
            expect(screen.getByText(site.title)).toBeInTheDocument();
            site.features.split(' · ').forEach((f) => expect(screen.getAllByText(f).length).toBeGreaterThan(0));
        });
        expect(screen.queryByText('Elementor')).toBeNull();
    });

    it('lists every service offered', () => {
        renderPage();
        const services = document.getElementById('services')!;
        WEB_DESIGN_SERVICES.forEach(({ title }) => {
            expect(within(services).getByText(title)).toBeInTheDocument();
        });
    });

    it('points both calls to action at on-page sections', () => {
        renderPage();
        expect(screen.getByRole('link', { name: 'Tell me about your project' })).toHaveAttribute(
            'href',
            '/contact?topic=website',
        );
        expect(screen.getByRole('link', { name: 'See recent work' })).toHaveAttribute('href', '#work');
    });
});
