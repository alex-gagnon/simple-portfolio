import { type Locator, type Page } from '@playwright/test';
import { SiteNav } from './SiteNav';
import { ContactForm } from '../components/ContactForm';

export class ContactPage extends SiteNav {
    readonly heading: Locator;
    readonly emailLink: Locator;
    readonly contactForm: ContactForm;

    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole('heading', { level: 1 });
        this.emailLink = page.getByRole('main').getByRole('link', { name: 'admin@alex-gagnon.com' });
        this.contactForm = new ContactForm(page.locator('form'), page.getByRole('main'));
    }

    async goto(query = '') {
        await this.page.goto(`/contact${query}`);
        await this.waitForApp();
    }
}
