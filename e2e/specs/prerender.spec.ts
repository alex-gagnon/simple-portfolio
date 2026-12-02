import { test, expect, devices, type APIRequestContext } from '@playwright/test';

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
        text: 'Where are you starting from?',
    },
    {
        path: '/contact',
        heading: 'Get in',
        title: 'Contact | Alex Gagnon',
        canonical: `${SITE}/contact/`,
        text: 'Send message',
    },
];

/** Opacity of the element times that of every ancestor: 0 means it can't be seen. */
const effectiveOpacity = (page: Page, selector: string) =>
    page
        .locator(selector)
        .first()
        .evaluate((el) => {
            let opacity = 1;
            for (let e: Element | null = el; e; e = e.parentElement) opacity *= Number(getComputedStyle(e).opacity);
            return opacity;
        });

/** `data-reveal` state of every RevealSection, plus how many can't be seen. */
const revealStates = (page: Page) =>
    page.evaluate(() => {
        const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
        return {
            count: els.length,
            states: [...new Set(els.map((el) => el.dataset.reveal))],
            invisible: els.filter((el) => {
                const style = getComputedStyle(el);
                return style.opacity !== '1' || style.visibility === 'hidden';
            }).length,
        };
    });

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

    test('scroll-reveal sections are visible in the prerendered HTML, before any JavaScript runs', async ({
        page,
        request,
    }) => {
        const html = await rawHtml(request, '/');
        const root = html.slice(html.indexOf('<div id="root"'));
        // Every RevealSection is rendered in its shown state, with no inline hiding.
        expect(root.match(/data-reveal="[^"]*"/g)?.length ?? 0).toBeGreaterThan(5);
        expect(root).not.toMatch(/data-reveal="(hidden|in)"/);
        expect(root).not.toMatch(/style="[^"]*(opacity:\s*0[;"]|visibility:\s*hidden)/);

        // With scripts allowed but the bundle not loaded yet (so index.html's <noscript> style doesn't
        // apply), the prerendered CSS alone shows every section, including those far below the fold.
        await page.route('**/assets/*.js', (route) => route.abort());
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/');
        const reveal = await revealStates(page);
        expect(reveal.states).toEqual(['']);
        expect(reveal.invisible).toBe(0);
        await page.locator('#experience').scrollIntoViewIfNeeded();
        expect(await effectiveOpacity(page, '#experience h2')).toBe(1);
        await expect(page.locator('html')).not.toHaveAttribute('data-app-ready');
    });

    test('pages show their content without JavaScript', async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false });
        const page = await context.newPage();
        await page.goto('/web-design');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites for small businesses');
        await expect(page.getByText('What You Get')).toBeVisible();
        expect(await effectiveOpacity(page, '#services h2')).toBe(1);
        await context.close();
    });
});

test.describe('Hover effects toggle before hydration', () => {
    test('the prerendered HTML hides it on touch screens with a CSS media query', async ({ request }) => {
        const html = await rawHtml(request, '/');
        const tag = html.match(/<button[^>]*data-testid="toggleHoverTheme"[^>]*>/)?.[0];
        expect(tag, 'toggle is in the prerendered markup').toBeTruthy();
        const classes = tag!.match(/class="([^"]+)"/)![1].split(' ');
        const hidden = classes.some((cls) =>
            html.includes(`@media (hover: none) and (pointer: coarse){.${cls}{display:none;}}`),
        );
        expect(hidden).toBe(true);
    });

    test('a phone never shows it, even before any JavaScript runs', async ({ browser, browserName }) => {
        test.skip(browserName === 'firefox', 'Firefox has no mobile emulation');
        const context = await browser.newContext({ ...devices['Pixel 7'], javaScriptEnabled: false });
        const page = await context.newPage();
        await page.goto('/');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByTestId('toggleHoverTheme')).toBeHidden();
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
                            (window as any).prerenderedFooter = document.querySelector('footer');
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
                    const footer = (window as any).prerenderedFooter as Element | null;
                    return {
                        h1: !!h1 && h1 === document.querySelector('h1'),
                        // The footer hydrates later, in its own island (HydrationIsland).
                        footer: !!footer && footer === document.querySelector('footer'),
                    };
                });
                expect(sameNode, 'the prerendered markup was hydrated, not replaced').toEqual({
                    h1: true,
                    footer: true,
                });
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

const hydrated = (page: Page) => page.locator('html[data-app-ready]').waitFor({ state: 'attached' });

test.describe('Scroll reveal after hydration', () => {
    test('with reduced motion, content is never hidden', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/');
        await hydrated(page);
        expect(await revealStates(page)).toMatchObject({ states: [''], invisible: 0 });
        await page.locator('#experience').scrollIntoViewIfNeeded();
        expect(await effectiveOpacity(page, '#experience h2')).toBe(1);
        expect(await revealStates(page)).toMatchObject({ states: [''], invisible: 0 });
    });

    test('with motion, a section below the fold animates in when scrolled into view', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto('/');
        await hydrated(page);
        const heading = page.locator('#experience [data-reveal]').first();
        // Below the fold: waiting to animate in (hidden only now, after hydration, while off screen).
        await expect(heading).toHaveAttribute('data-reveal', 'hidden');
        await expect(heading).toHaveCSS('opacity', '0');
        // The hero, on screen at load, was never hidden.
        await expect(page.locator('h1')).toHaveCSS('opacity', '1');

        await heading.scrollIntoViewIfNeeded();
        await expect(heading).toHaveAttribute('data-reveal', 'in');
        await expect(heading).toHaveCSS('transition-property', /opacity/);
        await expect(heading).toHaveCSS('opacity', '1');
    });

    test('content scrolled into view before hydration is not hidden when the page hydrates', async ({ page }) => {
        // Hold the app bundle so the reader scrolls the prerendered page first, as on a slow phone.
        const { promise: held, resolve: release } = Promise.withResolvers<void>();
        await page.route(/\/assets\/index-[^/]+\.js$/, async (route) => {
            await held;
            await route.continue();
        });
        await page.setViewportSize({ width: 390, height: 844 });
        // Module scripts hold back DOMContentLoaded, so don't wait for it: the markup is enough.
        await page.goto('/', { waitUntil: 'commit' });
        await page.locator('#experience h2').scrollIntoViewIfNeeded();
        expect(await effectiveOpacity(page, '#experience h2')).toBe(1);

        // Record any moment the on-screen heading turns invisible while the page hydrates.
        await page.evaluate(() => {
            const el = document.querySelector('#experience [data-reveal]') as HTMLElement;
            (window as any).hiddenWhileOnScreen = false;
            new MutationObserver(() => {
                if (el.dataset.reveal === 'hidden') (window as any).hiddenWhileOnScreen = true;
            }).observe(el, { attributes: true, attributeFilter: ['data-reveal'] });
        });
        release();
        await hydrated(page);
        expect(await page.evaluate(() => (window as any).hiddenWhileOnScreen)).toBe(false);
        expect(await effectiveOpacity(page, '#experience h2')).toBe(1);
        // Sections still below the reader's position wait to animate in.
        await expect(page.locator('#web-design [data-reveal]').first()).toHaveAttribute('data-reveal', 'hidden');
    });
});
