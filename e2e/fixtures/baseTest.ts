// @ts-check

import { test as base, type Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { WebDesignPage } from '../pages/WebDesignPage';
import { ContactPage } from '../pages/ContactPage';

// Disable all CSS transitions and animations so tests don't race against
// reveal/fade timing. Registered before goto() so it runs on every navigation.
// Init scripts run before the parser has created <head>, so document.head is
// usually still null here; append to <html> instead (a <style> there still applies).
const disableAnimations = (page: Page) =>
    page.addInitScript(() => {
        const style = document.createElement('style');
        style.textContent = `*, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
    }`;
        const attach = () => (document.head ?? document.documentElement).appendChild(style);
        if (document.documentElement) attach();
        else document.addEventListener('DOMContentLoaded', attach, { once: true });
    });

export const test = base.extend<{
    homePage: HomePage;
    webDesignPage: WebDesignPage;
    contactPage: ContactPage;
    scrollPage: (url: string) => Promise<void>;
}>({
    homePage: async ({ page }, use) => {
        await disableAnimations(page);
        const homePage = new HomePage(page);
        await homePage.goto();
        await use(homePage);
    },

    webDesignPage: async ({ page }, use) => {
        await disableAnimations(page);
        const webDesignPage = new WebDesignPage(page);
        await webDesignPage.goto();
        await use(webDesignPage);
    },

    // Not navigated automatically: tests pick the query string (e.g. ?topic=website).
    contactPage: async ({ page }, use) => {
        await disableAnimations(page);
        await use(new ContactPage(page));
    },

    scrollPage: async ({ page }, use) => {
        const scrollAndLoad = async (url: string) => {
            await page.goto(url);

            // The footer renders after every page's content — if it's visible, React has fully rendered the page
            await page.waitForSelector('footer', { state: 'visible' });

            // Scroll in viewport-height steps so every RevealSection's IntersectionObserver
            // fires. One rAF yield per step lets the observer process before moving on.
            // With animations disabled by the homePage init script this completes in ~100ms
            // vs the previous 100px/100ms interval approach (~5s for a full-length page).
            await page.evaluate(async () => {
                const vh = window.innerHeight;
                for (let y = 0; y < document.body.scrollHeight; y += vh) {
                    window.scrollTo(0, y);
                    await new Promise<void>((r) => requestAnimationFrame(() => r()));
                }
                window.scrollTo(0, 0);
            });
        };

        await use(scrollAndLoad);
    },
});

export { expect } from '@playwright/test';
