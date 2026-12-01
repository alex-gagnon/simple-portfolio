import { render, screen } from '@testing-library/react';
import { Hero } from './Hero';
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
        const wide = portrait.parentElement!.querySelector('source');
        expect(wide).toHaveAttribute('srcset', expect.stringContaining('/alex-gagnon-wide-1600.webp 1600w'));
    });

    it('lists quick facts beside the photo', () => {
        renderHero();
        const facts = screen.getByTestId('hero-facts');
        expect(facts).toHaveTextContent('New Hampshire Seacoast');
        expect(facts).toHaveTextContent('Private pilot');
    });
});
