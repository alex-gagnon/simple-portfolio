import { test, expect } from '../fixtures/baseTest';
import { AxeBuilder } from '@axe-core/playwright';
import { WEB_DESIGN_SITES } from '../../src/data/webDesign';

test.describe('Web Design Page', () => {
    test('direct load renders the page', async ({ webDesignPage }) => {
        const response = await webDesignPage.page.goto('/web-design');
        expect(response?.status()).toBe(200);
        await expect(webDesignPage.heading).toContainText('Websites for small businesses');
        await expect(webDesignPage.page).toHaveTitle('Website Design for Small Businesses | Alex Gagnon');
        await expect(webDesignPage.workSection.getByRole('link', { name: 'Visit Site' })).toHaveCount(
            WEB_DESIGN_SITES.length,
        );
        await expect(webDesignPage.servicesSection.getByRole('heading', { name: 'What You Get' })).toBeVisible();
    });

    test('each site card links out to its live site in a new tab', async ({ webDesignPage }) => {
        const links = webDesignPage.workSection.getByRole('link', { name: 'Visit Site' });
        await expect(links).toHaveCount(WEB_DESIGN_SITES.length);
        for (const [i, site] of WEB_DESIGN_SITES.entries()) {
            await expect(links.nth(i)).toHaveAttribute('href', site.demo);
            await expect(links.nth(i)).toHaveAttribute('target', '_blank');
        }
    });

    test('Web Design nav link is marked active on the page', async ({ webDesignPage, isMobile }) => {
        test.skip(!!isMobile, 'Desktop nav links are behind the hamburger menu on mobile');
        await expect(webDesignPage.navLink('Web Design')).toHaveCSS('font-weight', '700');
    });

    test('calls to action link to the contact page with website pre-selected', async ({ webDesignPage }) => {
        await expect(webDesignPage.projectButton).toHaveAttribute('href', '/contact?topic=website');
        await expect(webDesignPage.contactCtaButton).toHaveAttribute('href', '/contact?topic=website');

        await webDesignPage.projectButton.click();
        await expect(webDesignPage.page).toHaveURL(/\/contact\/?\?topic=website$/);
        await expect(
            webDesignPage.page
                .getByRole('group', { name: "What's this about?" })
                .getByRole('button', { name: 'A website for my business' }),
        ).toHaveAttribute('aria-pressed', 'true');
    });

    test('"See recent work" scrolls to the work section', async ({ webDesignPage }) => {
        await webDesignPage.recentWorkButton.click();
        await expect(webDesignPage.workSection).toBeInViewport();
    });

    test('About nav link lands on the home page About section', async ({ webDesignPage, isMobile }) => {
        await webDesignPage.goTo('About', !!isMobile);
        await expect(webDesignPage.page).toHaveURL(/\/about$/);
        await expect(webDesignPage.page.locator('#about')).toBeInViewport();
    });

    test('built HTML carries page-specific meta for link previews', async ({ request, baseURL }) => {
        test.skip(
            !!baseURL?.includes(':5173'),
            'Per-page static HTML only exists in the built preview (vite build), not the dev server',
        );
        const html = await (await request.get('/web-design/')).text();
        expect(html).toContain('<title>Website Design for Small Businesses | Alex Gagnon</title>');
        expect(html).toContain('<meta property="og:image" content="https://alex-gagnon.com/og-web-design.jpg"');
    });

    test('should pass basic WCAG rules', async ({ webDesignPage }) => {
        await expect(webDesignPage.heading).toBeVisible();
        const results = await new AxeBuilder({ page: webDesignPage.page })
            .withTags(['wcag2', 'wcag2aa', 'best-practice'])
            .analyze();
        expect(results.violations).toEqual([]);
    });
});
