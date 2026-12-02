import { test, expect, type APIRequestContext } from '@playwright/test';

// Every route's HTML is rendered at build time (scripts/prerender.mjs) and hydrated in the browser.
// These run against the built site (`npm run build` + `vite preview`); the dev server serves an empty shell.

const SITE = 'https://alex-gagnon.com';
const HOME_TITLE = 'Alex Gagnon | Developer Tooling, Test Platforms &amp; AI Agents';

const ROUTES = [
    { path: '/', heading: 'Hey there,', title: HOME_TITLE, canonical: `${SITE}/`, text: 'About Me' },
    { path: '/about', heading: 'Hey there,', title: HOME_TITLE, canonical: `${SITE}/`, text: 'About Me' },
    { path: '/projects', heading: 'Hey there,', title: HOME_TITLE, canonical: `${SITE}/`, text: 'Pilot Regs' },
    { path: '/experience', heading: 'Hey there,', title: HOME_TITLE, canonical: `${SITE}/`, text: 'Vestmark' },
    {
        path: '/web-design',
        heading: 'Websites for',
        title: 'Website Design for Small Businesses | Alex Gagnon',
        canonical: `${SITE}/web-design/`,
        text: 'Visit Site',
    },
    {
        path: '/contact',
        heading: 'Get in',
        title: 'Contact | Alex Gagnon',
        canonical: `${SITE}/contact/`,
        text: 'Send message',
    },
];

const withoutPrerenderedPath = (html: string) => html.replace(/data-prerendered-path="[^"]*"/, '');

/** The served HTML for a route, as a crawler or a browser before any JavaScript sees it. */
const rawHtml = async (request: APIRequestContext, path: string) => {
    const response = await request.get(path === '/' ? '/' : `${path}/`);
    expect(response.status()).toBe(200);
    return response.text();
};

test.describe('Prerendered HTML (no JavaScript)', () => {
    for (const route of ROUTES) {
        test(`${route.path} ships its rendered page, styles, and own meta`, async ({ request }) => {
            const html = await rawHtml(request, route.path);
            const root = html.slice(html.indexOf('<div id="root"'));

            expect(html).toContain(`<div id="root" data-prerendered-path="${route.path}">`);
            expect(root).toMatch(new RegExp(`<h1[^>]*>${route.heading}`));
            expect(root).toContain(route.text);
            expect(root).toContain('<header');
            expect(root).toContain('<footer');
            // Critical CSS from Emotion, so the markup paints styled before the bundle loads.
            expect(html).toMatch(/<style data-emotion="css [^"]+">[^<]+<\/style>/);
            expect(html).toMatch(/<style data-emotion="css-global [^"]+">/);
            // Page meta from the static-page-meta build step is still there.
            expect(html).toContain(`<title>${route.title}</title>`);
            expect(html).toContain(`<link rel="canonical" href="${route.canonical}"`);
            expect(html).toContain(`<meta property="og:url" content="${route.canonical}"`);
        });
    }

    test('home section paths serve the home page, so the first paint is the real page', async ({ request }) => {
        const home = await rawHtml(request, '/');
        const projects = await rawHtml(request, '/projects');
        expect(withoutPrerenderedPath(projects)).toBe(withoutPrerenderedPath(home));
    });

    test('pages show their content without JavaScript', async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false });
        const page = await context.newPage();
        await page.goto('/web-design');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites for small businesses');
        // Scroll-reveal sections start hidden for the animation; the <noscript> style shows them.
        await expect(page.getByText('What You Get')).toBeVisible();
        await context.close();
    });
});

test.describe('Hydration', () => {
    const paths = [...ROUTES.map((r) => r.path), '/contact?topic=website', '/#projects'];
    for (const width of [390, 1440]) {
        for (const path of paths) {
            test(`${path} at ${width}px hydrates without console errors or mismatch warnings`, async ({ page }) => {
                const problems: string[] = [];
                page.on('console', (msg) => {
                    const text = msg.text();
                    if (msg.type() === 'error' || /hydrat|did not match/i.test(text)) {
                        problems.push(`${msg.type()}: ${text}`);
                    }
                });
                page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
                // Keep a handle on the prerendered <h1> from before any script runs: hydration adopts the
                // existing DOM, so it must be the same node afterwards (a fresh client render would replace it).
                await page.addInitScript(() => {
                    document.addEventListener('readystatechange', () => {
                        if (document.readyState === 'interactive') {
                            (window as any).prerenderedH1 = document.querySelector('h1');
                        }
                    });
                });
                await page.setViewportSize({ width, height: 900 });
                await page.goto(path);
                await page.locator('html[data-app-ready]').waitFor({ state: 'attached' });
                await page.waitForLoadState('networkidle');
                await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
                const sameNode = await page.evaluate(() => {
                    const h1 = (window as any).prerenderedH1 as Element | null;
                    return !!h1 && h1 === document.querySelector('h1');
                });
                expect(sameNode, 'the prerendered markup was hydrated, not replaced').toBe(true);
                expect(problems).toEqual([]);
            });
        }
    }

    test('?topic=website picks the website intro and topic after hydration', async ({ page }) => {
        await page.goto('/contact?topic=website');
        await expect(page.getByTestId('contact-intro')).toContainText('Running a small business');
        await expect(page.getByRole('button', { name: 'A website for my business' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    });

    test('a direct visit to /projects hydrates and lands on the Projects section', async ({ page }) => {
        await page.goto('/projects');
        await expect(page.locator('#projects')).toBeInViewport();
    });
});
