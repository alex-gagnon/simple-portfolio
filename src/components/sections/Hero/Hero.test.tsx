import { render, screen } from '@testing-library/react';
import { BLANK_IMAGE, Hero } from './Hero';
import { ThemeProvider } from '@mui/material';
import { theme } from '../../../theme';
import { MemoryRouter } from 'react-router';

const renderHero = () =>
    render(
        <MemoryRouter>
            <ThemeProvider theme={theme}>
                <Hero />
            </ThemeProvider>
        </MemoryRouter>,
    );

describe('Hero', () => {
    it('renders name', () => {
        renderHero();
        expect(screen.getByText('Alex Gagnon')).toBeInTheDocument();
    });

    it('links the calls to action to the right sections', () => {
        renderHero();
        expect(screen.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '/projects');
        expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '/contact');
        expect(screen.getByRole('link', { name: /see my web design work/i })).toHaveAttribute('href', '/web-design');
    });

    it('shows a photo: a round avatar on phones and a portrait with responsive sources on larger screens', () => {
        renderHero();
        const [avatar, portrait] = screen.getAllByAltText('Alex Gagnon');
        expect(avatar).toHaveAttribute('src', '/alex-gagnon-avatar.webp');
        expect(portrait).toHaveAttribute('srcset', expect.stringContaining('/alex-gagnon-960.webp 960w'));
        // laptops and up get the wider crop through <picture>
        const wide = portrait.parentElement!.querySelector('source[media="(min-width: 1200px)"]');
        expect(wide).toHaveAttribute('srcset', expect.stringContaining('/alex-gagnon-wide-1600.webp 1600w'));
    });

    describe('photo loading', () => {
        // The page is prerendered, so the markup can't depend on the screen size: both photos are eager and
        // <picture> media queries point the one that's hidden at a blank image, so it never downloads.
        it('loads both photos eagerly, with the same markup on every screen size', () => {
            renderHero();
            for (const img of screen.getAllByAltText('Alex Gagnon')) {
                expect(img).toHaveAttribute('loading', 'eager');
                expect(img).toHaveAttribute('fetchpriority', 'high');
            }
        });

        it('phones: the portrait resolves to a blank image instead of downloading', () => {
            renderHero();
            const [, portrait] = screen.getAllByAltText('Alex Gagnon');
            const phone = portrait.parentElement!.querySelector('source');
            expect(phone).toHaveAttribute('media', '(max-width: 899.95px)');
            expect(phone).toHaveAttribute('srcset', BLANK_IMAGE);
        });

        it('tablets and up: the avatar resolves to a blank image instead of downloading', () => {
            renderHero();
            const [avatar] = screen.getAllByAltText('Alex Gagnon');
            const mdUp = avatar.parentElement!.querySelector('source');
            expect(mdUp).toHaveAttribute('media', '(min-width: 900px)');
            expect(mdUp).toHaveAttribute('srcset', BLANK_IMAGE);
        });
    });

    it('lists quick facts beside the photo', () => {
        renderHero();
        const facts = screen.getByTestId('hero-facts');
        expect(facts).toHaveTextContent('New Hampshire Seacoast');
        expect(facts).toHaveTextContent('Private pilot');
    });
});
