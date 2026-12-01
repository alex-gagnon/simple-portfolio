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
    test('shows validation error for empty form', async ({ contactPage }) => {
        await contactPage.contactForm.submit();
        await expect(contactPage.contactForm.errorMessage).toHaveText('Name is required.');
    });

    test('shows error for invalid email', async ({ contactPage }) => {
        await contactPage.contactForm.nameField.fill('testName');
        await contactPage.contactForm.emailField.fill('invalid email');
        await contactPage.contactForm.submit();
        await expect(contactPage.contactForm.errorMessage).toHaveText('A valid email address is required.');
    });

    test('shows error for empty message', async ({ contactPage }) => {
        await contactPage.contactForm.fill({ name: 'testName', email: 'a@b.com' });
        await contactPage.contactForm.submit();
        await expect(contactPage.contactForm.errorMessage).toHaveText('Message is required.');
    });
});
