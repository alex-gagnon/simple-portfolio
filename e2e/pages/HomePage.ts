import { type Locator, type Page } from '@playwright/test';
import { SiteNav, type NavLabel } from './SiteNav';

export type { NavLabel };

export class HomePage extends SiteNav {
    readonly heroHeading: Locator;
    readonly heroWorkButton: Locator;
    readonly heroContactButton: Locator;
    readonly heroWebDesignLink: Locator;
    readonly aboutSection: Locator;
    readonly projectsSection: Locator;
    readonly featuredProject: Locator;
    readonly webDesignSection: Locator;
    readonly webDesignPageButton: Locator;
    readonly webDesignThumbnails: Locator;
    readonly skillsHeading: Locator;
    readonly contactCta: Locator;
    readonly contactCtaButton: Locator;

    constructor(page: Page) {
        super(page);
        this.heroHeading = page.locator('h1');
        this.heroWorkButton = page.getByRole('link', { name: 'See my work' });
        this.heroContactButton = page.getByRole('main').getByRole('link', { name: 'Get in touch' }).first();
        this.heroWebDesignLink = page.getByRole('link', { name: 'See my web design work →' });
        this.aboutSection = page.locator('#about');
        this.projectsSection = page.locator('#projects');
        this.featuredProject = this.projectsSection.getByRole('heading', { name: 'Pilot Regs' });
        this.webDesignSection = page.locator('#web-design');
        this.webDesignPageButton = this.webDesignSection.getByRole('link', {
            name: 'Services and how to work with me →',
        });
        // Teaser: one link wrapping a thumbnail per client site, pointing at /web-design#work
        this.webDesignThumbnails = this.webDesignSection.getByRole('link', { name: 'See client websites' });
        // Skills is a compact strip inside #about, not its own section
        this.skillsHeading = this.aboutSection.getByRole('heading', { name: 'Skills & Tools' });
        this.contactCta = page.getByRole('region', { name: "Let's talk" });
        this.contactCtaButton = this.contactCta.getByRole('link', { name: 'Get in touch' });
    }

    async goto() {
        await this.page.goto('/');
        await this.waitForApp();
    }
}
