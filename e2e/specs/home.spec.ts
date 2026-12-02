// @ts-check

import { test, expect } from '../fixtures/baseTest';
import { AxeBuilder } from '@axe-core/playwright';
import { WEB_DESIGN_SITES } from '../../src/data/webDesign';

test.describe('Home Page', () => {
    test('has title', async ({ homePage }) => {
        await expect(homePage.heroHeading).toBeVisible();
        await expect(homePage.page).toHaveTitle('Alex Gagnon | Developer Tooling, Test Platforms & AI Agents');
    });

    test('floating nav appears after scrolling and returns to top on click', async ({ homePage }) => {
        await expect(homePage.floatingNav).toHaveCSS('opacity', '0');
        // Hidden from assistive tech and the tab order until it's shown
        await expect(homePage.floatingNav).toHaveAttribute('aria-hidden', 'true');
        await expect(homePage.floatingNav).toHaveAttribute('tabindex', '-1');

        await homePage.page.evaluate(() => {
            window.scrollBy(0, 300);
            // webkit headless doesn't always fire the scroll event from programmatic
            // scrolling — dispatch it explicitly so useScrolled picks up the change
            window.dispatchEvent(new Event('scroll'));
        });
        await expect(homePage.floatingNav).toHaveCSS('opacity', '1');
        await expect(homePage.floatingNav).toHaveAttribute('aria-hidden', 'false');
        await expect(homePage.floatingNav).toHaveAttribute('tabindex', '0');

        await homePage.clickFloatingNav();
        await homePage.page.waitForFunction(() => window.scrollY === 0);
    });
});

// Mobile menu
test.describe('Mobile Navigation', () => {
    test.use({ viewport: { width: 300, height: 844 } });

    test('opens and closes hamburger menu', async ({ homePage }) => {
        await expect(homePage.menu).toHaveAttribute('aria-expanded', 'false');
        await homePage.clickMenu();
        await expect(homePage.menu).toHaveAttribute('aria-expanded', 'true');
        await expect(homePage.mobileNavLink('About')).toBeVisible();
        await expect(homePage.mobileNavLink('About')).toHaveAttribute('href', '/about');

        await homePage.clickMobileNavLink('About');
        await expect(homePage.mobileNavLink('About')).not.toBeVisible();
        await expect(homePage.aboutSection).toBeInViewport();
    });
});

test.describe('Hero', () => {
    test('calls to action point at projects, contact, and web design', async ({ homePage }) => {
        await expect(homePage.heroWorkButton).toHaveAttribute('href', '/projects');
        await expect(homePage.heroContactButton).toHaveAttribute('href', '/contact');
        await expect(homePage.heroWebDesignLink).toHaveAttribute('href', '/web-design');
    });

    test('"See my work" scrolls to the Projects section', async ({ homePage }) => {
        await homePage.heroWorkButton.click();
        await expect(homePage.projectsSection).toBeInViewport();
    });
});

test.describe('Section URLs', () => {
    test('a direct visit to /projects opens the home page at the Projects section', async ({ page }) => {
        await page.goto('/projects');
        await expect(page.locator('#projects')).toBeInViewport();
        await expect(page.locator('h1')).not.toBeInViewport();
    });

    test('old /#experience links redirect to the clean /experience path', async ({ page }) => {
        await page.goto('/#experience');
        await expect(page).toHaveURL(/\/experience$/);
        await expect(page.locator('#experience')).toBeInViewport();
    });

    test('nav links change the URL and scroll without reloading the page', async ({ homePage, isMobile }) => {
        test.skip(isMobile, 'desktop nav');
        const page = homePage.page;
        await page.evaluate(() => ((window as unknown as { noReloadMarker: boolean }).noReloadMarker = true));
        await page.locator('header').getByRole('link', { name: 'Experience', exact: true }).click();
        await expect(page).toHaveURL(/\/experience$/);
        await expect(page.locator('#experience')).toBeInViewport();
        await page.locator('header').getByRole('link', { name: 'Web Design', exact: true }).click();
        await expect(page).toHaveURL(/\/web-design$/);
        expect(await page.evaluate(() => (window as unknown as { noReloadMarker?: boolean }).noReloadMarker)).toBe(
            true,
        );
    });
});

test.describe('Projects Section', () => {
    test('Pilot Regs is featured above the project cards', async ({ homePage }) => {
        await expect(homePage.featuredProject).toBeVisible();
        const featuredBox = await homePage.featuredProject.boundingBox();
        const firstCardBox = await homePage.projectsSection
            .getByRole('heading', { name: 'Personal AI Marketplace' })
            .boundingBox();
        expect(featuredBox!.y).toBeLessThan(firstCardBox!.y);
    });

    test('QE Marketplace is a second case study, after Pilot Regs, with no outbound link', async ({ homePage }) => {
        const pilotRegs = homePage.projectsSection.locator('article[aria-labelledby="featured-project-title"]');
        const qe = homePage.projectsSection.locator('article[aria-labelledby="qe-marketplace-title"]');
        await expect(qe.getByRole('heading', { level: 3, name: 'QE Marketplace' })).toBeVisible();
        await expect(qe.getByRole('link')).toHaveCount(0);
        await expect(qe.getByRole('img')).toHaveCount(0);
        expect((await pilotRegs.boundingBox())!.y).toBeLessThan((await qe.boundingBox())!.y);
    });

    test('"This Portfolio" is no longer a project card', async ({ homePage }) => {
        await expect(homePage.projectsSection.getByRole('heading', { name: 'This Portfolio' })).toHaveCount(0);
    });
});

test.describe('Featured project on small screens', () => {
    for (const width of [390, 768]) {
        test.describe(`${width}px wide`, () => {
            test.use({ viewport: { width, height: 900 } });

            test('reads problem, then screenshot, then how it works, then results and the live link', async ({
                homePage,
            }) => {
                const article = homePage.projectsSection.locator('article[aria-labelledby="featured-project-title"]');
                await article.scrollIntoViewIfNeeded();
                const top = async (locator: ReturnType<typeof article.locator>) => (await locator.boundingBox())!.y;
                const problem = await top(article.getByRole('heading', { name: 'The problem' }));
                const screenshot = await top(article.getByAltText('Screenshot of Pilot Regs'));
                const how = await top(article.getByRole('heading', { name: 'How it works' }));
                const results = await top(article.getByText('20 min → 30 sec'));
                const link = await top(article.getByRole('link', { name: 'Try it live' }));
                expect(problem).toBeLessThan(screenshot);
                expect(screenshot).toBeLessThan(how);
                expect(how).toBeLessThan(results);
                expect(results).toBeLessThan(link);
            });
        });
    }
});

test.describe('Web Design Section', () => {
    test('nav link opens the Web Design page', async ({ homePage, isMobile }) => {
        test.skip(!!isMobile, 'Desktop nav links are behind the hamburger menu on mobile');
        await homePage.clickNavLink('Web Design');
        await expect(homePage.page).toHaveURL(/\/web-design\/?$/);
        await expect(homePage.page.getByRole('heading', { level: 1 })).toContainText('Websites for small businesses');
    });

    test('section button links to the Web Design page', async ({ homePage }) => {
        await expect(homePage.webDesignPageButton).toHaveAttribute('href', '/web-design');
    });

    test('thumbnails link to the client work on the Web Design page', async ({ homePage }) => {
        // The home page is a teaser now; live-site "Visit Site" cards live on /web-design (see webDesign.spec.ts)
        await expect(homePage.webDesignSection.getByRole('link', { name: 'Visit Site' })).toHaveCount(0);
        await expect(homePage.webDesignThumbnails).toHaveAttribute('href', '/web-design#work');
        await expect(homePage.webDesignThumbnails.getByRole('img')).toHaveCount(
            WEB_DESIGN_SITES.filter((s) => s.image).length,
        );

        await homePage.webDesignThumbnails.click();
        await expect(homePage.page).toHaveURL(/\/web-design\/?#work$/);
        await expect(homePage.page.locator('#work')).toBeInViewport();
    });
});

test.describe('About Section', () => {
    test('includes the Skills & Tools strip', async ({ homePage }) => {
        await expect(homePage.skillsHeading).toBeVisible();
    });
});

test.describe('Contact Call to Action', () => {
    test('home page has no contact form, only a "Let\'s talk" band linking to /contact', async ({ homePage }) => {
        await expect(homePage.page.locator('form')).toHaveCount(0);
        await expect(homePage.contactCta).toBeVisible();
        await expect(homePage.contactCtaButton).toHaveAttribute('href', '/contact');
    });

    test('"Get in touch" opens the contact page', async ({ homePage }) => {
        await homePage.contactCtaButton.click();
        await expect(homePage.page).toHaveURL(/\/contact\/?$/);
        await expect(homePage.page.locator('form')).toBeVisible();
    });
});

test.describe('Accessibility Scans', () => {
    test('homepage should pass basic WCAG rules', async ({ homePage }) => {
        const accessibilityScanResults = await new AxeBuilder({ page: homePage.page })
            .withTags(['wcag2', 'wcag2aa', 'best-practice'])
            .analyze();

        expect(accessibilityScanResults.violations).toEqual([]);
    });

    // Keyboard navigation
    // Safari requires OS-level "Full Keyboard Access"; mobile/Edge headless don't Tab to links
    test('nav links are reachable by keyboard', async ({ homePage, browserName, isMobile }, testInfo) => {
        test.skip(
            browserName === 'webkit' || !!isMobile || testInfo.project.name === 'Microsoft Edge',
            'Mobile, Safari, and Edge headless tab-to-link navigation not applicable',
        );
        await homePage.page.keyboard.press('Tab');
        const hasFocus = await homePage.page.evaluate(
            () => document.activeElement !== null && document.activeElement !== document.body,
        );
        expect(hasFocus).toBe(true);
    });
});

test.describe('Visual Regressions - Dynamic Content', () => {
    // Snapshots are Linux-only baselines — skip on local Windows/macOS where
    // font rendering differs. Generate via: npm run test:e2e:update-snapshots
    test.skip(!process.env.CI, 'Visual regression tests only run in the Linux Docker/CI environment');
    // Double-navigation (homePage + scrollPage) can make Firefox slow under parallelism
    test.setTimeout(90_000);
    test('homepage layout snapshot matches baseline', async ({ homePage, scrollPage }) => {
        await scrollPage('/');

        await expect(homePage.page).toHaveScreenshot('homepage.png', {
            maxDiffPixelRatio: 0.02,
            fullPage: true,
        });
    });
});

test.describe('Local Storage Persistance', () => {
    test('hover toggle state persists across reload', async ({ homePage, isMobile }) => {
        test.skip(!!isMobile, 'The toggle is hidden on touch devices');
        await expect(homePage.toggleHoverTheme).toHaveAttribute('aria-label', 'Disable hover effects');
        await homePage.clickHoverToggle();

        await homePage.page.reload();
        await expect(homePage.toggleHoverTheme).toHaveAttribute('aria-label', 'Enable hover effects');
    });
});

test.describe('Hover effects toggle', () => {
    test('is hidden on touch devices and has a 44px target elsewhere', async ({ homePage, isMobile }) => {
        if (isMobile) {
            // Hidden with a CSS media query, so the prerendered markup is the same on every device.
            await expect(homePage.toggleHoverTheme).toBeHidden();
            return;
        }
        const box = await homePage.toggleHoverTheme.boundingBox();
        expect(box!.width).toBeGreaterThanOrEqual(44);
        expect(box!.height).toBeGreaterThanOrEqual(44);
    });
});

test.describe('Skip link', () => {
    test('is the first Tab stop and moves focus to the main content', async ({
        homePage,
        browserName,
        isMobile,
    }, testInfo) => {
        test.skip(
            browserName === 'webkit' || !!isMobile || testInfo.project.name === 'Microsoft Edge',
            'Mobile, Safari, and Edge headless tab-to-link navigation not applicable',
        );
        const page = homePage.page;
        const skipLink = page.getByRole('link', { name: 'Skip to content' });
        await expect(skipLink).not.toBeInViewport();

        await page.keyboard.press('Tab');
        await expect(skipLink).toBeFocused();
        await expect(skipLink).toBeInViewport();

        await page.keyboard.press('Enter');
        await expect(page.getByRole('main')).toBeFocused();
        // The next Tab continues from the page content, past the header nav.
        await page.keyboard.press('Tab');
        await expect(page.getByRole('banner').locator(':focus')).toHaveCount(0);
    });
});

test.describe('Tap targets', () => {
    test('small inline and footer links are at least 24px tall', async ({ homePage }) => {
        const page = homePage.page;
        const footer = page.getByRole('contentinfo');
        const links = [
            homePage.heroWebDesignLink,
            footer.getByRole('link', { name: 'admin@alex-gagnon.com' }),
            ...['About', 'Experience', 'Projects', 'Web Design', 'Contact'].map((name) =>
                footer.getByRole('link', { name, exact: true }),
            ),
        ];
        for (const link of links) {
            const box = await link.boundingBox();
            expect(box!.height, await link.textContent()).toBeGreaterThanOrEqual(24);
        }
    });
});
