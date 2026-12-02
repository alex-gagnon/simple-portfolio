import { test, expect } from '../fixtures/baseTest';
import { AxeBuilder } from '@axe-core/playwright';
import { WEB_DESIGN_SITES } from '../../src/data/webDesign';

test.describe('Web Design Page', () => {
    test('direct load renders the page', async ({ webDesignPage }) => {
        const response = await webDesignPage.page.goto('/web-design');
        // The fixture already loaded this page, so a browser may revalidate from cache (Firefox answers 304).
        expect([200, 304]).toContain(response?.status());
        await expect(webDesignPage.heading).toContainText('Websites for small businesses');
        await expect(webDesignPage.page).toHaveTitle('Website Design for Small Businesses | Alex Gagnon');
        await expect(webDesignPage.workSection.getByRole('link', { name: /^Visit .+'s site/ })).toHaveCount(
            WEB_DESIGN_SITES.length,
        );
        await expect(webDesignPage.servicesSection.getByRole('heading', { name: 'What You Get' })).toBeVisible();
    });

    test('each site card links out to its live site in a new tab, saying whose site it is', async ({
        webDesignPage,
    }) => {
        const names = ["Visit Janet's site", "Visit Portside's site", "Visit Glitter Crypt's site"];
        for (const [i, site] of WEB_DESIGN_SITES.entries()) {
            const link = webDesignPage.workSection.getByRole('link', {
                name: `${names[i]} (opens in a new tab)`,
                exact: true,
            });
            await expect(link).toHaveAttribute('href', site.demo);
            await expect(link).toHaveAttribute('target', '_blank');
            await expect(link).toBeVisible();
        }
    });

    test('card buttons line up with the card text', async ({ webDesignPage }) => {
        const card = webDesignPage.workSection.locator('.MuiCard-root').first();
        const textLeft = (await card.locator('.MuiCardContent-root').first().locator('p').boundingBox())!.x;
        const buttonLeft = (await card.getByRole('link', { name: /^Visit / }).boundingBox())!.x;
        expect(Math.abs(buttonLeft - textLeft)).toBeLessThanOrEqual(1);
    });

    test('introduces Alex, his commitments, and where a project can start, after Recent Work', async ({
        webDesignPage,
    }) => {
        const page = webDesignPage.page;
        const h2s = await page.getByRole('heading', { level: 2 }).allTextContents();
        const work = h2s.indexOf('Recent Work');
        expect(h2s.slice(work, work + 5)).toEqual([
            'Recent Work',
            "Who you'll be working with",
            'What you can count on',
            'Where are you starting from?',
            'What You Get',
        ]);

        const who = page.locator('#working-with-me');
        await expect(who.getByRole('img', { name: 'Alex Gagnon' })).toBeVisible();
        await expect(who).toContainText("I'm Alex, and I live on the New Hampshire Seacoast.");

        const commitments = page.locator('#commitments').getByRole('listitem');
        await expect(commitments).toHaveCount(5);
        await expect(page.locator('#commitments')).toContainText('Your domain and your site are yours.');
        await expect(page.locator('#commitments')).toContainText('I reply within one business day');

        const start = page.locator('#starting-points');
        await expect(start.getByRole('listitem')).toHaveCount(4);
        await expect(start).toContainText('Design work only');
        await expect(start).toContainText('the first step is the same: a quick conversation');
    });

    test('"What You Get" says the domain and site stay the client\'s', async ({ webDesignPage }) => {
        await expect(webDesignPage.servicesSection).toContainText('Your domain and your site stay yours.');
        await expect(webDesignPage.servicesSection).not.toContainText('handled');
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
