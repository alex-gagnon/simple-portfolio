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
        expect(SKILLS['Web Design & Development']).toEqual(expect.arrayContaining(['Next.js', 'FastAPI']));
        expect(SKILLS['AI & Developer Tooling']).toContain('pgvector');
        expect(SKILLS.Infrastructure).toContain('Supabase');
    });
});
