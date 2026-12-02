import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ContactForm, DEFAULT_MESSAGE_PROMPT, type ContactTopic } from './ContactForm';
import { ThemeProvider } from '@mui/material';
import { theme } from '../../../theme';

const renderForm = (defaultTopic?: ContactTopic) =>
    render(
        <ThemeProvider theme={theme}>
            <ContactForm defaultTopic={defaultTopic} />
        </ThemeProvider>,
    );

const fillValid = () => {
    fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
};

describe('ContactForm', () => {
    it('renders all fields and submit button', () => {
        renderForm();
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
    });

    it('lets browsers autofill name and email, and makes "Send message" a filled primary button', () => {
        renderForm();
        expect(screen.getByLabelText(/name/i)).toHaveAttribute('autocomplete', 'name');
        expect(screen.getByLabelText(/email/i)).toHaveAttribute('autocomplete', 'email');
        expect(screen.getByRole('button', { name: /send message/i })).toHaveClass('MuiButton-contained');
    });

    it('updates field values on change', () => {
        renderForm();
        const nameInput = screen.getByLabelText(/name/i);
        fireEvent.change(nameInput, { target: { name: 'name', value: 'Test User' } });
        expect(nameInput).toHaveValue('Test User');
    });

    it('shows success state after successful submission', async () => {
        global.fetch = vi.fn().mockResolvedValueOnce({ ok: true });
        renderForm();

        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        await waitFor(() => expect(screen.getByText(/message sent/i)).toBeInTheDocument());
        const thanks = screen.getByText(/thanks for reaching out/i);
        // Without the website topic there's no reply-time promise.
        expect(thanks).toHaveTextContent("Thanks for reaching out. I'll get back to you soon.");
        expect(thanks.textContent).not.toMatch(/\u2014/); // no em dashes in copy
    });

    it('shows error message on failed submission', async () => {
        global.fetch = vi.fn().mockResolvedValueOnce({ ok: false });
        // The component logs the failure; silence it here and assert on it instead.
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
        renderForm();

        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        await waitFor(() => expect(screen.getByText(/something went wrong/i)).toBeInTheDocument());
        const alert = screen.getByRole('alert');
        expect(alert).toHaveTextContent('Something went wrong. Try emailing admin@alex-gagnon.com directly.');
        expect(alert.textContent).not.toMatch(/\u2014/); // no em dashes in copy
        expect(consoleError).toHaveBeenCalledWith('ContactForm submission error:', expect.any(Error));
        consoleError.mockRestore();
    });

    it('marks the invalid field and ties its error to it', () => {
        renderForm();
        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'not-an-email' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        const email = screen.getByLabelText(/email/i);
        expect(email).toHaveAttribute('aria-invalid', 'true');
        expect(email).toHaveAccessibleDescription('A valid email address is required.');
        expect(email).toHaveFocus();
        expect(screen.getByLabelText(/name/i)).toHaveAttribute('aria-invalid', 'false');
    });

    it('shows every field error at once and focuses the first invalid field', () => {
        global.fetch = vi.fn();
        renderForm();
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        const name = screen.getByLabelText(/name/i);
        const email = screen.getByLabelText(/email/i);
        const message = screen.getByLabelText(/message/i);
        for (const field of [name, email, message]) expect(field).toHaveAttribute('aria-invalid', 'true');
        expect(name).toHaveAccessibleDescription('Name is required.');
        expect(email).toHaveAccessibleDescription('A valid email address is required.');
        expect(message).toHaveAccessibleDescription('Message is required.');
        expect(name).toHaveFocus();
        expect(global.fetch).not.toHaveBeenCalled();
    });

    it('clears a field error once the field is fixed', () => {
        renderForm();
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);
        const name = screen.getByLabelText(/name/i);
        fireEvent.change(name, { target: { name: 'name', value: 'Alex' } });
        expect(name).toHaveAttribute('aria-invalid', 'false');
        expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-invalid', 'true');
    });

    it('shows a prompt under the message field before it is focused', () => {
        renderForm();
        expect(screen.getByLabelText(/message/i)).toHaveAccessibleDescription(DEFAULT_MESSAGE_PROMPT);
        expect(screen.getByLabelText(/message/i)).not.toHaveAttribute('placeholder');
    });

    it('announces success in a status region and moves focus to it', async () => {
        global.fetch = vi.fn().mockResolvedValueOnce({ ok: true });
        renderForm();
        fillValid();
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        const status = await screen.findByRole('status');
        expect(status).toHaveTextContent('Message sent!');
        expect(screen.getByRole('heading', { name: 'Message sent!' })).toHaveFocus();
    });

    it('promises a reply within one business day for website inquiries', async () => {
        global.fetch = vi.fn().mockResolvedValueOnce({ ok: true });
        renderForm('Website');
        fillValid();
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        const status = await screen.findByRole('status');
        expect(status).toHaveTextContent("Thanks for reaching out. I'll reply within one business day.");
        expect(status.textContent).not.toMatch(/\u2014/);
    });

    it('sends the honeypot field so the form service can reject bots', async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce({ ok: true });
        global.fetch = fetchMock;
        const { container } = renderForm();

        fireEvent.change(container.querySelector('input[name="_honeypot"]')!, { target: { value: 'spam' } });
        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);

        await waitFor(() => expect(fetchMock).toHaveBeenCalled());
        expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
            name: 'Alex',
            email: 'a@b.com',
            message: 'Hello',
            _honeypot: 'spam',
        });
    });

    it('sends the chosen topic and switches the message hint for website inquiries', async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce({ ok: true });
        global.fetch = fetchMock;
        renderForm();
        fireEvent.click(screen.getByRole('button', { name: 'A website for my business' }));
        expect(screen.getByRole('button', { name: 'A website for my business' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
        expect(screen.getByLabelText(/message/i)).toHaveAccessibleDescription(
            'What does your business do, and what should the site help with?',
        );

        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);
        await waitFor(() => expect(fetchMock).toHaveBeenCalled());
        expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ topic: 'Website' });
    });

    it('omits the topic when none is chosen', async () => {
        const fetchMock = vi.fn().mockResolvedValueOnce({ ok: true });
        global.fetch = fetchMock;
        renderForm();
        fireEvent.change(screen.getByLabelText(/name/i), { target: { name: 'name', value: 'Alex' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { name: 'email', value: 'a@b.com' } });
        fireEvent.change(screen.getByLabelText(/message/i), { target: { name: 'message', value: 'Hello' } });
        fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!);
        await waitFor(() => expect(fetchMock).toHaveBeenCalled());
        expect(JSON.parse(fetchMock.mock.calls[0][1].body)).not.toHaveProperty('topic');
    });
});
