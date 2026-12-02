import type { MouseEvent } from 'react';
import { AuroraBackground, ErrorBoundary, FloatingNav, Footer, Header, HexGrid } from './components';
import { theme } from './theme';
import { Box, Container, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet } from 'react-router';
import { MotionProvider } from './context/MotionContext';
import { HydrationIsland, useAfterHydration } from './components/ui/HydrationIsland/HydrationIsland';
import { useRouteScroll } from './hooks/useRouteScroll';
import { PAGE_MAX_WIDTH, pageGutterSx, skipLinkSx } from './styles/shared';

const MAIN_ID = 'main';

/** Moves keyboard focus to <main> without adding #main to the URL (the router treats hashes as scroll targets). */
const skipToMain = (e: MouseEvent<HTMLAnchorElement>) => {
    const main = document.getElementById(MAIN_ID);
    if (!main) return;
    e.preventDefault();
    main.focus();
    main.scrollIntoView();
};

/**
 * The hex grid is a blank canvas until its script draws it, so it isn't prerendered; setting it up
 * (sizing, building the grid, the first draw) waits until the page has hydrated and the browser is idle.
 * Its own component, so mounting it re-renders nothing else.
 */
const DeferredHexGrid = () => (useAfterHydration() ? <HexGrid /> : null);

const Portfolio = () => {
    useRouteScroll();
    return (
        <ErrorBoundary>
            <MotionProvider>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <Box component="a" href={`#${MAIN_ID}`} onClick={skipToMain} sx={skipLinkSx}>
                        Skip to content
                    </Box>
                    <AuroraBackground />
                    <DeferredHexGrid />
                    {/* Only the skip link, hero and page frame hydrate in the first task; the header (its menu
                        mounts a portal, which costs a second render) hydrates right after, in its own island.
                        A click on it before then hydrates it first and is then handled. */}
                    <HydrationIsland>
                        <Header />
                        <FloatingNav />
                    </HydrationIsland>
                    <Container
                        component="main"
                        id={MAIN_ID}
                        tabIndex={-1}
                        maxWidth={false}
                        sx={{
                            position: 'relative',
                            zIndex: 1,
                            ...pageGutterSx,
                            maxWidth: PAGE_MAX_WIDTH,
                            mx: 'auto',
                            // Programmatic focus target only: no ring around the whole page.
                            '&:focus': { outline: 'none' },
                            // Same gap above the footer on every page, whatever bottom padding the page sets.
                            '& > :last-child': { pb: { xs: 6, md: 8 } },
                        }}
                    >
                        <Outlet />
                    </Container>
                    <HydrationIsland>
                        <Footer />
                    </HydrationIsland>
                </ThemeProvider>
            </MotionProvider>
        </ErrorBoundary>
    );
};

export default Portfolio;
