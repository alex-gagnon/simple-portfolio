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

describe('Project cards', () => {
    it('no longer lists "This Portfolio"', () => {
        expect(PROJECTS.map((p) => p.title)).not.toContain('This Portfolio');
    });
});
