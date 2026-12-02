import { test, expect } from '../fixtures/baseTest';
import { AxeBuilder } from '@axe-core/playwright';

test.describe('Contact Page', () => {
    test('direct load renders the page and form', async ({ contactPage }) => {
        const response = await contactPage.page.goto('/contact');
        expect(response?.status()).toBe(200);
        await expect(contactPage.heading).toHaveText('Get in touch.');
        await expect(contactPage.page).toHaveTitle('Contact | Alex Gagnon');
        await expect(contactPage.contactForm.nameField).toBeVisible();
        await expect(contactPage.emailLink).toHaveAttribute('href', 'mailto:admin@alex-gagnon.com');
    });

    test('no topic is pre-selected by default', async ({ contactPage }) => {
        await contactPage.goto();
        for (const label of ['A role or engineering work', 'A website for my business', 'Something else'] as const) {
            await expect(contactPage.contactForm.topic(label)).toHaveAttribute('aria-pressed', 'false');
        }
    });

    test('?topic=website pre-selects the website topic', async ({ contactPage }) => {
        await contactPage.goto('?topic=website');
        await expect(contactPage.contactForm.topic('A website for my business')).toHaveAttribute(
            'aria-pressed',
            'true',
        );
        await expect(contactPage.contactForm.topic('A role or engineering work')).toHaveAttribute(
            'aria-pressed',
            'false',
        );
        // The prompt sits under the field as helper text, visible before the field is focused.
        await expect(contactPage.contactForm.messageField).toHaveAccessibleDescription(
            'What does your business do, and what should the site help with?',
        );
        await expect(
            contactPage.page.getByText('What does your business do, and what should the site help with?'),
        ).toBeVisible();
    });

    test('intro speaks to small-business owners only when ?topic=website', async ({ contactPage }) => {
        const intro = contactPage.page.getByTestId('contact-intro');
        await contactPage.goto();
        await expect(intro).toHaveText(/^Whether it's a role on your team/);
        await expect(intro).not.toContainText('business day');
        await contactPage.goto('?topic=website');
        await expect(intro).toHaveText(/^Running a small business and need a website/);
        await expect(intro).toContainText("I'll reply personally within one business day.");
    });

    test('topic toggle is exclusive', async ({ contactPage }) => {
        await contactPage.goto();
        await contactPage.contactForm.topic('A role or engineering work').click();
        await expect(contactPage.contactForm.topic('A role or engineering work')).toHaveAttribute(
            'aria-pressed',
            'true',
        );
        await contactPage.contactForm.topic('Something else').click();
        await expect(contactPage.contactForm.topic('Something else')).toHaveAttribute('aria-pressed', 'true');
        await expect(contactPage.contactForm.topic('A role or engineering work')).toHaveAttribute(
            'aria-pressed',
            'false',
        );
    });

    test('Contact nav link is marked active on the contact page', async ({ contactPage, isMobile }) => {
        test.skip(!!isMobile, 'Desktop nav links are behind the hamburger menu on mobile');
        await contactPage.goto();
        await expect(contactPage.navLink('Contact')).toHaveCSS('font-weight', '700');
    });

    test('built HTML carries page-specific meta for link previews', async ({ request, baseURL }) => {
        test.skip(
            !!baseURL?.includes(':5173'),
            'Per-page static HTML only exists in the built preview (vite build), not the dev server',
        );
        const html = await (await request.get('/contact/')).text();
        expect(html).toContain('<title>Contact | Alex Gagnon</title>');
        expect(html).toContain('<link rel="canonical" href="https://alex-gagnon.com/contact/"');
    });

    test('should pass basic WCAG rules', async ({ contactPage }) => {
        await contactPage.goto();
        await expect(contactPage.contactForm.nameField).toBeVisible();
        const results = await new AxeBuilder({ page: contactPage.page })
            .withTags(['wcag2', 'wcag2aa', 'best-practice'])
            .analyze();
        expect(results.violations).toEqual([]);
    });
});
