import React from 'react';
import { render, screen } from '@testing-library/react';
import { SkillsGrid } from './SkillsGrid';
import { MockTheme } from '../../../MockTheme';
import { SKILLS } from '../../../data/skills';

describe('SkillsGrid', () => {
    test('renders heading', () => {
        render(
            <MockTheme>
                <SkillsGrid />
            </MockTheme>,
        );
        expect(screen.getByRole('heading', { name: /skills/i })).toBeInTheDocument();
    });

    test('renders all skill categories', () => {
        render(
            <MockTheme>
                <SkillsGrid />
            </MockTheme>,
        );
        Object.keys(SKILLS).forEach((category) => {
            expect(screen.getByRole('heading', { name: category })).toBeInTheDocument();
        });
    });

    test('renders every skill as a chip', () => {
        render(
            <MockTheme>
                <SkillsGrid />
            </MockTheme>,
        );
        Object.values(SKILLS)
            .flat()
            .forEach((item) => {
                expect(screen.getByText(item)).toBeInTheDocument();
            });
    });

    test('lists the Pilot Regs stack in sensible groups', () => {
        render(
            <MockTheme>
                <SkillsGrid />
            </MockTheme>,
        );
        ['FastAPI', 'Next.js', 'pgvector', 'Supabase'].forEach((item) => {
            expect(screen.getByText(item)).toBeInTheDocument();
        });
        expect(SKILLS['AI & Developer Tooling']).toContain('pgvector');
        expect(SKILLS.Infrastructure).toContain('Supabase');
    });

    test('keeps app frameworks apart from web design page builders', () => {
        expect(SKILLS['App Frameworks']).toEqual(expect.arrayContaining(['React', 'Next.js', 'FastAPI']));
        expect(SKILLS['Web Design']).toEqual(expect.arrayContaining(['WordPress', 'Elementor', 'Shopify']));
        for (const framework of ['React', 'Next.js', 'FastAPI', 'MUI']) {
            expect(SKILLS['Web Design']).not.toContain(framework);
        }
        // Every skill appears in exactly one group.
        const all = Object.values(SKILLS).flat();
        expect(new Set(all).size).toBe(all.length);
    });
});
