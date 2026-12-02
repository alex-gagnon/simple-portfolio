import { type Locator, type Page } from '@playwright/test';
import { SiteNav } from './SiteNav';

export class WebDesignPage extends SiteNav {
    readonly heading: Locator;
    readonly projectButton: Locator;
    readonly recentWorkButton: Locator;
    readonly workSection: Locator;
    readonly servicesSection: Locator;
    readonly contactCta: Locator;
    readonly contactCtaButton: Locator;

    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole('heading', { level: 1 });
        this.projectButton = page.getByRole('link', { name: 'Tell me about your project' });
        this.recentWorkButton = page.getByRole('link', { name: 'See recent work' });
        this.workSection = page.locator('#work');
        this.servicesSection = page.locator('#services');
        this.contactCta = page.getByRole('region', { name: 'Tell me about your project' });
        this.contactCtaButton = this.contactCta.getByRole('link', { name: 'Start the conversation' });
    }

    async goto() {
        await this.page.goto('/web-design');
        await this.waitForApp();
    }
}
