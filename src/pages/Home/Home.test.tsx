import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { WEB_DESIGN_SITES } from '../../data/webDesign';
import { Home } from './Home';
import { MockTheme } from '../../MockTheme';

test('renders about info', () => {
    render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    const nameText = screen.getByText('Alex Gagnon');
    expect(nameText).toBeInTheDocument();
});

test('renders About Me section', () => {
    render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    const aboutHeading = screen.getByText('About Me');
    expect(aboutHeading).toBeInTheDocument();
});

test('renders Highlights section', () => {
    render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    const highlightsHeading = screen.getByText('Highlights');
    expect(highlightsHeading).toBeInTheDocument();
});

test('renders Skills & Tools inside the About section', () => {
    render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    const skillsHeading = screen.getByText('Skills & Tools');
    expect(skillsHeading.closest('#about')).not.toBeNull();
});

test('renders the web design teaser with client thumbnails and a link to the full page', () => {
    const { container } = render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    const teaser = container.querySelector('#web-design') as HTMLElement;
    expect(teaser).not.toBeNull();
    expect(within(teaser).getByRole('heading', { name: 'Web Design' })).toBeInTheDocument();
    WEB_DESIGN_SITES.forEach((site) => {
        expect(within(teaser).getByAltText(`Screenshot of ${site.title}`)).toBeInTheDocument();
    });
    expect(within(teaser).getByRole('link', { name: /services and how to work with me/i })).toHaveAttribute(
        'href',
        '/web-design',
    );
});

test('does not link to a resume', () => {
    render(
        <MockTheme>
            <Home />
        </MockTheme>,
    );
    expect(screen.queryByRole('link', { name: /r[eé]sum[eé]/i })).toBeNull();
});
