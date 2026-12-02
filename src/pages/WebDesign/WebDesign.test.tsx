import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { WebDesign } from './WebDesign';
import { MockTheme } from '../../MockTheme';
import {
    WEB_DESIGN_ABOUT,
    WEB_DESIGN_COMMITMENTS,
    WEB_DESIGN_SERVICES,
    WEB_DESIGN_SITES,
    WEB_DESIGN_STARTING_POINTS,
} from '../../data/webDesign';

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

    it('names whose site each "Visit" button opens, and says it opens a new tab', () => {
        renderPage();
        const names = ["Visit Janet's site", "Visit Portside's site", "Visit Glitter Crypt's site"];
        names.forEach((name, i) => {
            const link = screen.getByRole('link', { name: `${name} (opens in a new tab)` });
            expect(link).toHaveAttribute('href', WEB_DESIGN_SITES[i].demo);
            expect(link).toHaveAttribute('target', '_blank');
        });
        expect(screen.queryByRole('link', { name: /^visit site/i })).toBeNull();
    });

    it('adds who you work with, what you can count on, and where you start, right after Recent Work', () => {
        renderPage();
        const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
        const work = h2s.indexOf('Recent Work');
        expect(h2s.slice(work, work + 5)).toEqual([
            'Recent Work',
            "Who you'll be working with",
            'What you can count on',
            'Where are you starting from?',
            'What You Get',
        ]);
    });

    it('introduces Alex with his photo and his own words', () => {
        renderPage();
        const section = document.getElementById('working-with-me')!;
        expect(within(section).getByRole('img', { name: 'Alex Gagnon' })).toHaveAttribute(
            'src',
            '/alex-gagnon-avatar.webp',
        );
        expect(section).toHaveTextContent("I'm Alex, and I live on the New Hampshire Seacoast.");
        WEB_DESIGN_ABOUT.forEach((p) => expect(section).toHaveTextContent(p));
    });

    it('lists every commitment, including domain ownership and post-launch support', () => {
        renderPage();
        const list = within(document.getElementById('commitments')!).getByRole('list');
        expect(
            within(list)
                .getAllByRole('listitem')
                .map((li) => li.textContent),
        ).toEqual(WEB_DESIGN_COMMITMENTS);
        expect(list).toHaveTextContent('Your domain and your site are yours.');
        expect(list).toHaveTextContent('I reply within one business day');
        expect(list).toHaveTextContent('30 days of support');
    });

    it('lists the starting points and the shared first step', () => {
        renderPage();
        const section = document.getElementById('starting-points')!;
        expect(section).toHaveTextContent(WEB_DESIGN_STARTING_POINTS.intro);
        expect(
            within(section)
                .getAllByRole('listitem')
                .map((li) => li.textContent),
        ).toEqual(WEB_DESIGN_STARTING_POINTS.options.map((o) => o.text));
        expect(section).toHaveTextContent(WEB_DESIGN_STARTING_POINTS.outro);
    });

    it("does not suggest Alex keeps the client's domain", () => {
        const domain = WEB_DESIGN_SERVICES.find((s) => /domain/i.test(s.title))!;
        expect(domain.title).not.toMatch(/handled/i);
        expect(domain.description).toContain('Your domain and your site stay yours.');
    });

    it('publishes no prices', () => {
        renderPage();
        expect(document.body.textContent).not.toMatch(/\$\s?\d/);
    });
});
