import React from 'react';
import { render, screen } from '@testing-library/react';
import { Card } from './Card';
import { MockTheme } from '../../../MockTheme';

const testCardWithButtons = {
    title: 'test title',
    description: 'test description',
    demo: 'https://example.com',
    github: 'https://github.com/example',
    stack: 'React · TypeScript · MUI',
};

const testCardNoButtons = {
    title: 'test title no buttons',
    description: 'test description',
    demo: '',
    github: '',
    stack: 'Python · FastAPI',
};

const testCardInProgress = {
    title: 'test title in progress',
    description: 'test description',
    demo: 'https://example.com',
    github: 'https://github.com/example',
    stack: 'React · TypeScript',
    inProgress: true,
};

const testCardCustomLabel = {
    title: 'test title custom label',
    description: 'test description',
    demo: 'https://example.com',
    github: '',
    stack: 'WordPress',
    linkLabel: 'Visit Site',
};

describe('<Card />', () => {
    test('renders title', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        const heading = screen.getByRole('heading');
        expect(heading).toHaveTextContent(testCardWithButtons.title);
    });

    test('renders description', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        const text = screen.getByText(testCardWithButtons.description);
        expect(text).toBeInTheDocument();
    });

    test('renders demo button when demo URL is provided', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        const text = screen.getByRole('link', { name: 'Demo (opens in a new tab)' });
        expect(text).toBeInTheDocument();
    });

    test('does not render demo button when demo URL is empty', () => {
        render(
            <MockTheme>
                <Card {...testCardNoButtons} />
            </MockTheme>,
        );
        const buttons = screen.queryAllByRole('link', { name: /demo/i });
        expect(buttons).toHaveLength(0);
    });

    test('renders github button when github URL is provided', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        const text = screen.getByRole('link', { name: 'GitHub (opens in a new tab)' });
        expect(text).toBeInTheDocument();
    });

    test('does not render github button when github URL is empty', () => {
        render(
            <MockTheme>
                <Card {...testCardNoButtons} />
            </MockTheme>,
        );
        const buttons = screen.queryAllByRole('link', { name: /github/i });
        expect(buttons).toHaveLength(0);
    });

    test('renders stack items as chips', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        expect(screen.getByText('React')).toBeInTheDocument();
        expect(screen.getByText('TypeScript')).toBeInTheDocument();
        expect(screen.getByText('MUI')).toBeInTheDocument();
    });

    test('renders "In Progress" badge when inProgress is true', () => {
        render(
            <MockTheme>
                <Card {...testCardInProgress} />
            </MockTheme>,
        );
        expect(screen.getByText('In Progress')).toBeInTheDocument();
    });

    test('does not render "In Progress" badge when inProgress is false', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        const badges = screen.queryAllByText('In Progress');
        expect(badges).toHaveLength(0);
    });

    test('renders custom link label instead of "Demo" when linkLabel is provided', () => {
        render(
            <MockTheme>
                <Card {...testCardCustomLabel} />
            </MockTheme>,
        );
        expect(screen.getByRole('link', { name: 'Visit Site (opens in a new tab)' })).toBeInTheDocument();
        expect(screen.queryAllByRole('link', { name: /demo/i })).toHaveLength(0);
    });

    test('renders a screenshot when image is provided', () => {
        render(
            <MockTheme>
                <Card {...testCardCustomLabel} image="/screenshots/test.webp" />
            </MockTheme>,
        );
        const img = screen.getByAltText(`Screenshot of ${testCardCustomLabel.title}`);
        expect(img).toHaveAttribute('src', '/screenshots/test.webp');
        // the screenshot link is a mouse convenience only; the button stays the single accessible link
        expect(screen.getAllByRole('link', { name: 'Visit Site (opens in a new tab)' })).toHaveLength(1);
    });

    test('does not render a screenshot when image is not provided', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        expect(screen.queryAllByRole('img')).toHaveLength(0);
    });

    test('demo link opens in a new tab with safe rel attributes', () => {
        render(
            <MockTheme>
                <Card {...testCardCustomLabel} />
            </MockTheme>,
        );
        const link = screen.getByRole('link', { name: 'Visit Site (opens in a new tab)' });
        expect(link).toHaveAttribute('href', testCardCustomLabel.demo);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    test('outbound buttons show an external-link icon and say they open a new tab', () => {
        render(
            <MockTheme>
                <Card {...testCardWithButtons} />
            </MockTheme>,
        );
        for (const name of ['Demo', 'GitHub']) {
            const link = screen.getByRole('link', { name: `${name} (opens in a new tab)` });
            expect(link).toHaveAttribute('target', '_blank');
            expect(link.querySelector('[data-testid="OpenInNewIcon"]')).toHaveAttribute('aria-hidden', 'true');
        }
    });
});
