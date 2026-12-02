import { test, expect } from '../fixtures/baseTest';

// The contact form moved off the home page onto /contact.
test.beforeEach(async ({ contactPage }) => {
    await contactPage.goto();
});

test.describe('Email Form - Network Mocking', () => {
    test('shows success state after valid submission', async ({ contactPage }) => {
        await contactPage.page.route('**/submit-form.com/**', (route) => route.fulfill({ status: 200, body: '{}' }));

        await contactPage.contactForm.fillAndSubmit({ name: 'testName', email: 'a@b.com', message: 'Hello there' });
        await expect(contactPage.contactForm.successMessage).toBeVisible();
    });

    test('shows error when submission fails', async ({ contactPage }) => {
        await contactPage.page.route('**/submit-form.com/**', (route) => route.fulfill({ status: 500 }));

        await contactPage.contactForm.fillAndSubmit({ name: 'testName', email: 'a@b.com', message: 'Hello there' });
        await expect(contactPage.contactForm.errorMessage).toHaveText(/Something went wrong/);
    });

    test('sends the selected topic with the submission', async ({ contactPage }) => {
        let body: Record<string, unknown> | undefined;
        await contactPage.page.route('**/submit-form.com/**', (route) => {
            body = route.request().postDataJSON();
            return route.fulfill({ status: 200, body: '{}' });
        });

        await contactPage.contactForm.topic('A website for my business').click();
        await contactPage.contactForm.fillAndSubmit({ name: 'testName', email: 'a@b.com', message: 'Hello there' });
        await expect(contactPage.contactForm.successMessage).toBeVisible();
        expect(body).toMatchObject({ name: 'testName', email: 'a@b.com', message: 'Hello there', topic: 'Website' });
    });
});

test.describe('Email Form - Client-side', () => {
    test('shows every field error at once and focuses the first invalid field', async ({ contactPage }) => {
        const form = contactPage.contactForm;
        await form.submit();
        await expect(form.nameField).toHaveAttribute('aria-invalid', 'true');
        await expect(form.emailField).toHaveAttribute('aria-invalid', 'true');
        await expect(form.messageField).toHaveAttribute('aria-invalid', 'true');
        await expect(form.nameField).toHaveAccessibleDescription('Name is required.');
        await expect(form.emailField).toHaveAccessibleDescription('A valid email address is required.');
        await expect(form.messageField).toHaveAccessibleDescription('Message is required.');
        await expect(form.nameField).toBeFocused();
    });

    test('shows error for invalid email and focuses it', async ({ contactPage }) => {
        await contactPage.contactForm.nameField.fill('testName');
        await contactPage.contactForm.emailField.fill('invalid email');
        await contactPage.contactForm.submit();
        await expect(contactPage.contactForm.emailField).toHaveAccessibleDescription(
            'A valid email address is required.',
        );
        await expect(contactPage.contactForm.emailField).toBeFocused();
        await expect(contactPage.contactForm.nameField).toHaveAttribute('aria-invalid', 'false');
    });

    test('shows error for empty message and focuses it', async ({ contactPage }) => {
        await contactPage.contactForm.fill({ name: 'testName', email: 'a@b.com' });
        await contactPage.contactForm.submit();
        await expect(contactPage.contactForm.messageField).toHaveAccessibleDescription('Message is required.');
        await expect(contactPage.contactForm.messageField).toBeFocused();
    });
});

test.describe('Email Form - Success', () => {
    test('announces success in a status region and moves focus to it', async ({ contactPage }) => {
        await contactPage.page.route('**/submit-form.com/**', (route) => route.fulfill({ status: 200, body: '{}' }));
        await contactPage.contactForm.fillAndSubmit({ name: 'testName', email: 'a@b.com', message: 'Hello there' });
        await expect(contactPage.contactForm.successStatus).toContainText('Message sent!');
        await expect(contactPage.contactForm.successStatus).toContainText(
            "Thanks for reaching out. I'll get back to you soon.",
        );
        await expect(contactPage.page.getByRole('heading', { name: 'Message sent!' })).toBeFocused();
    });

    test('website inquiries are promised a reply within one business day', async ({ contactPage }) => {
        await contactPage.page.route('**/submit-form.com/**', (route) => route.fulfill({ status: 200, body: '{}' }));
        await contactPage.goto('?topic=website');
        await contactPage.contactForm.fillAndSubmit({ name: 'testName', email: 'a@b.com', message: 'Hello there' });
        await expect(contactPage.contactForm.successStatus).toContainText(
            "Thanks for reaching out. I'll reply within one business day.",
        );
    });
});
