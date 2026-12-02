import { type ComponentType, lazy, useState } from 'react';
import { Route, Routes } from 'react-router';
import { Home } from './pages/Home/Home';
import Portfolio from './Portfolio';
import { HOME_SECTION_IDS } from './constants/nav';
import { HydrationIsland } from './components/ui/HydrationIsland/HydrationIsland';

/**
 * A page that loads on demand, with a `preload()` that fetches its chunk ahead of time.
 * Once loaded it renders the page directly instead of through `lazy`, so hydrating a prerendered
 * page whose chunk was preloaded never suspends (no blank flash while the chunk arrives).
 */
const lazyPage = (load: () => Promise<ComponentType>) => {
    let Loaded: ComponentType | null = null;
    let pending: Promise<ComponentType> | null = null;
    const preload = () =>
        (pending ??= load().then((C) => {
            Loaded = C;
            return C;
        }));
    const Lazy = lazy(() => preload().then((C) => ({ default: C })));
    const Page = () => {
        // Decided once per mount, so a chunk finishing later never swaps the component (and its state) out.
        const [Ready] = useState(() => Loaded);
        return Ready ? <Ready /> : <Lazy />;
    };
    return Object.assign(Page, { preload });
};

// Home is the landing page, so it ships in the main bundle; the other pages load on demand.
const WebDesign = lazyPage(() => import('./pages/WebDesign/WebDesign').then((m) => m.WebDesign));
const Contact = lazyPage(() => import('./pages/Contact/Contact').then((m) => m.Contact));

const LAZY_PAGES: Record<string, { preload: () => Promise<unknown> }> = {
    '/web-design': WebDesign,
    '/contact': Contact,
};

/** `/contact/` -> `/contact`; `/` stays `/`. */
export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

/** Loads the code for the page at `pathname` if it's one of the on-demand pages. */
export const preloadRoute = async (pathname: string) => {
    await LAZY_PAGES[normalizePath(pathname)]?.preload();
};

/** Every path that gets its own prerendered HTML file at build time. */
export const PRERENDER_PATHS = ['/', ...HOME_SECTION_IDS.map((id) => `/${id}`), '/web-design', '/contact'];

export const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<Portfolio />}>
            <Route index element={<Home />} />
            {HOME_SECTION_IDS.map((id) => (
                <Route key={id} path={id} element={<Home />} />
            ))}
            <Route
                path="web-design"
                element={
                    <HydrationIsland>
                        <WebDesign />
                    </HydrationIsland>
                }
            />
            <Route
                path="contact"
                element={
                    <HydrationIsland>
                        <Contact />
                    </HydrationIsland>
                }
            />
        </Route>
    </Routes>
);
