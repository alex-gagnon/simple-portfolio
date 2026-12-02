import { type Locator, type Page } from '@playwright/test';

export type NavLabel = 'About' | 'Experience' | 'Projects' | 'Web Design' | 'Contact';

/** Header navigation shared by every page (desktop links + mobile hamburger menu). */
export class SiteNav {
    readonly page: Page;
    readonly header: Locator;
    readonly menu: Locator;
    readonly toggleHoverTheme: Locator;
    readonly floatingNav: Locator;

    // Scoping this to the MUI menu panel means mobileNavLink() won't
    // accidentally match the (CSS-hidden) desktop links in the same DOM.
    readonly mobileMenuPanel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = page.getByRole('banner');
        // includeHidden: while the MUI menu is open it aria-hides the rest of the page,
        // including this button, and we still want to read its aria-expanded state.
        this.menu = page.getByRole('button', { name: 'Open navigation menu', includeHidden: true });
        this.toggleHoverTheme = page.getByTestId('toggleHoverTheme');
        this.floatingNav = page.getByLabel('Scroll to top');
        this.mobileMenuPanel = page.locator('[id="menu-appbar"]');
    }

    /**
     * Pages are prerendered, so they look ready before React has hydrated them and attached its handlers.
     * Wait for the app's ready marker (src/index.tsx) before typing or clicking.
     */
    async waitForApp() {
        await this.page.locator('html[data-app-ready]').waitFor({ state: 'attached' });
    }

    // Scoped to the header and exact: the footer repeats the nav links, and the
    // hero's "See my web design work →" would otherwise match 'Web Design'.
    navLink(name: NavLabel): Locator {
        return this.header.getByRole('link', { name, exact: true });
    }

    // MUI MenuItems render as role="menuitem" (even with component="a").
    mobileNavLink(name: NavLabel): Locator {
        return this.mobileMenuPanel.getByRole('menuitem', { name, exact: true });
    }

    async clickNavLink(name: NavLabel) {
        return this.navLink(name).click();
    }

    async clickMobileNavLink(name: NavLabel) {
        return this.mobileNavLink(name).click();
    }

    async clickMenu() {
        await this.menu.click();
    }

    /** Uses the desktop links or the hamburger menu depending on viewport. */
    async goTo(name: NavLabel, isMobile: boolean) {
        if (isMobile) {
            await this.clickMenu();
            await this.clickMobileNavLink(name);
        } else {
            await this.clickNavLink(name);
        }
    }

    async clickHoverToggle() {
        await this.toggleHoverTheme.click();
    }

    async clickFloatingNav() {
        await this.floatingNav.click();
    }
}
