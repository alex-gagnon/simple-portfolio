import { type Locator } from '@playwright/test';

export interface ContactFormFields {
    name?: string;
    email?: string;
    message?: string;
}

export type TopicLabel = 'A role or engineering work' | 'A website for my business' | 'Something else';

export class ContactForm {
    readonly nameField: Locator;
    readonly emailField: Locator;
    readonly messageField: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    /** The confirmation that replaces the form: a status region, focused when it appears. */
    readonly successStatus: Locator;
    readonly errorMessage: Locator;
    readonly topicGroup: Locator;

    // Accept a Locator (not Page) so this can be scoped to any container —
    // pass page.locator('form') from the parent page object.
    // The success message replaces the <form>, so it's looked up on `root` (the page) when given.
    constructor(container: Locator, root: Locator = container) {
        this.nameField = container.getByLabel('Name');
        this.emailField = container.getByLabel('Email');
        this.messageField = container.getByLabel('Message');
        this.submitButton = container.getByRole('button', { name: 'Send message' });
        this.successMessage = root.getByText('Message sent!');
        this.successStatus = root.getByRole('status');
        this.errorMessage = container.getByRole('alert');
        this.topicGroup = container.getByRole('group', { name: "What's this about?" });
    }

    topic(label: TopicLabel): Locator {
        return this.topicGroup.getByRole('button', { name: label });
    }

    async fill({ name, email, message }: ContactFormFields) {
        if (name !== undefined) await this.nameField.fill(name);
        if (email !== undefined) await this.emailField.fill(email);
        if (message !== undefined) await this.messageField.fill(message);
    }

    async submit() {
        await this.submitButton.click();
    }

    async fillAndSubmit(fields: ContactFormFields) {
        await this.fill(fields);
        await this.submit();
    }
}
