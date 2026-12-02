import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { FeaturedProject } from './FeaturedProject';
import { MockTheme } from '../../../MockTheme';
import { FEATURED_PROJECT, FEATURED_PROJECTS, PROJECTS, QE_MARKETPLACE } from '../../../data/projects';
import type { FeaturedProjectData } from '../../../data/projects';

const renderFeatured = (project: FeaturedProjectData = FEATURED_PROJECT) =>
    render(
        <MockTheme>
            <FeaturedProject {...project} />
        </MockTheme>,
    );

const renderAll = () =>
    render(
        <MockTheme>
            {FEATURED_PROJECTS.map((project) => (
                <FeaturedProject key={project.id} {...project} />
            ))}
        </MockTheme>,
    );

describe('FeaturedProject', () => {
    it('renders the title as a level-3 heading', () => {
        renderFeatured();
        expect(screen.getByRole('heading', { level: 3, name: FEATURED_PROJECT.title })).toBeInTheDocument();
    });

    it('keeps Pilot Regs on the featured-project-title id that e2e selectors use', () => {
        renderFeatured();
        const article = screen.getByRole('article', { name: 'Pilot Regs' });
        expect(article).toHaveAttribute('aria-labelledby', 'featured-project-title');
        expect(document.getElementById('featured-project-title')).toHaveTextContent('Pilot Regs');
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
        const link = screen.getByRole('link', { name: 'Try it live (opens in a new tab)' });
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

describe('Featured case studies', () => {
    it('lists Pilot Regs first, then QE Marketplace', () => {
        expect(FEATURED_PROJECTS.map((p) => p.title)).toEqual(['Pilot Regs', 'QE Marketplace']);
    });

    it('renders both case studies with unique headings and ids', () => {
        renderAll();
        const articles = screen.getAllByRole('article');
        expect(articles).toHaveLength(2);

        const labelIds = articles.map((a) => a.getAttribute('aria-labelledby'));
        expect(new Set(labelIds).size).toBe(2);
        expect(labelIds).toEqual(['featured-project-title', 'qe-marketplace-title']);
        labelIds.forEach((id) => expect(document.querySelectorAll(`#${id}`)).toHaveLength(1));

        expect(screen.getByRole('heading', { level: 3, name: 'Pilot Regs' })).toHaveAttribute(
            'id',
            'featured-project-title',
        );
        expect(screen.getByRole('heading', { level: 3, name: 'QE Marketplace' })).toHaveAttribute(
            'id',
            'qe-marketplace-title',
        );
    });

    it('QE Marketplace has its story, results, and walkthrough but no external link or screenshot', () => {
        renderFeatured(QE_MARKETPLACE);
        const article = screen.getByRole('article', { name: 'QE Marketplace' });
        const scope = within(article);

        expect(scope.getByRole('heading', { level: 4, name: 'The problem' })).toBeInTheDocument();
        expect(scope.getByRole('heading', { level: 4, name: 'How it works' })).toBeInTheDocument();
        QE_MARKETPLACE.results.forEach(({ stat }) => expect(scope.getByText(stat)).toBeInTheDocument());
        expect(scope.getByRole('heading', { level: 4, name: QE_MARKETPLACE.flow!.title })).toBeInTheDocument();
        expect(scope.getAllByRole('listitem').map((li) => li.textContent)).toEqual(
            expect.arrayContaining(QE_MARKETPLACE.flow!.steps.map((step) => expect.stringContaining(step))),
        );

        expect(scope.queryAllByRole('link')).toHaveLength(0);
        // Pilot Regs has no Key decisions section
        expect(FEATURED_PROJECT.decisions).toBeUndefined();
        expect(article.querySelector('a')).toBeNull();
        expect(scope.queryByRole('img')).toBeNull();
    });

    it('QE Marketplace copy keeps internal tools generic and uses the site-backed numbers', () => {
        const text = JSON.stringify(QE_MARKETPLACE);
        expect(text).toContain('30+');
        expect(text).toContain('~45');
        expect(text).toContain('~15');
        expect(text).not.toMatch(/jira|confluence|testrail|xray|zephyr|—/i);
    });
});

describe('QE Marketplace ownership and setup', () => {
    it('ends with a Key decisions list', () => {
        renderFeatured(QE_MARKETPLACE);
        const article = screen.getByRole('article', { name: 'QE Marketplace' });
        const headings = within(article)
            .getAllByRole('heading', { level: 4 })
            .map((h) => h.textContent);
        expect(headings.at(-1)).toBe('Key decisions');
        QE_MARKETPLACE.decisions!.forEach(({ label, text }) => {
            expect(within(article).getByText(label)).toBeVisible();
            expect(within(article).getByText(text)).toBeVisible();
        });
        expect(QE_MARKETPLACE.decisions!.length).toBeGreaterThanOrEqual(2);
        expect(QE_MARKETPLACE.decisions!.length).toBeLessThanOrEqual(3);
    });

    it('says Alex built it first, his team now contributes, and how engineers get set up', () => {
        const text = JSON.stringify(QE_MARKETPLACE);
        expect(text).toMatch(/I built the marketplace from the ground up myself/);
        expect(text).toMatch(/my team, and they now contribute to it/);
        expect(text).toMatch(/start Claude and add the marketplace as a plugin/);
        expect(text).toMatch(/already include it in their \.claude configuration/);
    });

    it('makes no claim about evals: quality is checked by human review', () => {
        const text = JSON.stringify(QE_MARKETPLACE);
        expect(text).not.toMatch(/\beval/i);
        expect(text).toMatch(/A person reviews the output at each stage/);
    });

    it('keeps the ~45 to ~15 minute figure in its results, not repeated in the story', () => {
        expect(QE_MARKETPLACE.results.map((r) => r.stat)).toContain('~45 → ~15 min');
        expect(QE_MARKETPLACE.problem).not.toMatch(/45/);
    });
});

describe('Pilot Regs answers', () => {
    it('show the source regulation text and link to it on the FAA site', () => {
        const answers = FEATURED_PROJECT.howItWorks.find((h) => h.label === 'Answers')!.text;
        expect(answers).toContain('shows the actual regulation text alongside it');
        expect(answers).toContain("links to that regulation on the FAA's site");
    });
});

describe('Project cards', () => {
    it('no longer lists "This Portfolio"', () => {
        expect(PROJECTS.map((p) => p.title)).not.toContain('This Portfolio');
    });

    it('no longer lists the Weather MCP Server tutorial project', () => {
        expect(PROJECTS.map((p) => p.title)).not.toContain('Weather MCP Server');
        expect(JSON.stringify(PROJECTS)).not.toMatch(/weather/i);
    });
});
