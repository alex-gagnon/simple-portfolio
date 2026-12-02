import React, { useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { CacheProvider } from '@emotion/react';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/latin-700.css';
import './index.css';
import { AppRoutes, normalizePath, preloadRoute } from './App';
import { createEmotionCache } from './emotionCache';
import { markShellHydrated, whenHydrated } from './components/ui/HydrationIsland/HydrationIsland';

const container = document.getElementById('root') as HTMLElement;

/**
 * Marks <html data-app-ready> once React has hydrated (or rendered) the whole page and its handlers are attached.
 * The prerendered page looks ready before that; e2e tests wait for this before typing or clicking.
 * A parent's effect runs after its children's, so this runs after the shell (everything outside a
 * HydrationIsland); the islands hydrate afterwards, in their own tasks, and `whenHydrated` waits for them.
 */
const AppReady = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
        const unsubscribe = whenHydrated(() => {
            document.documentElement.dataset.appReady = 'true';
        });
        markShellHydrated();
        return unsubscribe;
    }, []);
    return children;
};

const app = (
    <React.StrictMode>
        <CacheProvider value={createEmotionCache()}>
            <BrowserRouter>
                <AppReady>
                    <AppRoutes />
                </AppReady>
            </BrowserRouter>
        </CacheProvider>
    </React.StrictMode>
);

// The build writes each page's markup into its HTML file (scripts/prerender.mjs) and records which path it
// was rendered for. Hydrate only when that matches the URL: after the 404.html redirect, or in `npm run dev`,
// the markup is for another page (or missing), so render from scratch instead.
const prerenderedPath = container.dataset.prerenderedPath;
if (prerenderedPath && prerenderedPath === normalizePath(window.location.pathname)) {
    // Load an on-demand page's code first so hydration doesn't suspend and blank the page.
    void preloadRoute(window.location.pathname).then(() => hydrateRoot(container, app));
} else {
    container.textContent = '';
    createRoot(container).render(app);
}
