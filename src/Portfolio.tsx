import { AuroraBackground, ErrorBoundary, FloatingNav, Footer, Header, HexGrid } from './components';
import { theme } from './theme';
import { Container, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet } from 'react-router';
import { MotionProvider } from './context/MotionContext';
import { useRouteScroll } from './hooks/useRouteScroll';

const Portfolio = () => {
    useRouteScroll();
    return (
        <ErrorBoundary>
            <MotionProvider>
                <ThemeProvider theme={theme}>
                    <AuroraBackground />
                    <HexGrid />
                    <Header />
                    <FloatingNav />
                    <Container
                        component="main"
                        maxWidth={false}
                        sx={{
                            position: 'relative',
                            zIndex: 1,
                            px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 7 },
                            maxWidth: { xs: '100%', xl: '1900px' },
                            mx: 'auto',
                        }}
                    >
                        <CssBaseline />
                        <Outlet />
                    </Container>
                    <Footer />
                </ThemeProvider>
            </MotionProvider>
        </ErrorBoundary>
    );
};

export default Portfolio;
