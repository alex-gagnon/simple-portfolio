import React from 'react';
import { render, screen } from '@testing-library/react';
import { Contact } from './Contact';
import { MockTheme } from '../../MockTheme';

const renderPage = () =>
    render(
        <MockTheme>
            <Contact />
        </MockTheme>,
    );

describe('Contact page', () => {
    afterEach(() => window.history.replaceState(null, '', '/'));

    it('renders one page heading, the form, and sets the title', () => {
        renderPage();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
        expect(document.title).toBe('Contact | Alex Gagnon');
    });

    it('pre-selects the topic from ?topic= in the URL', () => {
        window.history.replaceState(null, '', '/contact?topic=website');
        renderPage();
        expect(screen.getByRole('button', { name: 'A website for my business' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    });

    it('selects nothing when the topic is missing or unknown', () => {
        window.history.replaceState(null, '', '/contact?topic=nope');
        renderPage();
        expect(screen.queryAllByRole('button', { pressed: true })).toHaveLength(0);
    });

    it('shows the general intro when no topic is in the URL', () => {
        renderPage();
        const intro = screen.getByTestId('contact-intro');
        expect(intro).toHaveTextContent(/^Whether it's a role on your team, a tooling or automation problem/);
        expect(intro).not.toHaveTextContent(/small business/i);
    });

    it('keeps the general intro for non-website topics', () => {
        window.history.replaceState(null, '', '/contact?topic=engineering');
        renderPage();
        expect(screen.getByTestId('contact-intro')).toHaveTextContent(/^Whether it's a role on your team/);
    });

    it('speaks to small-business owners when ?topic=website', () => {
        window.history.replaceState(null, '', '/contact?topic=website');
        renderPage();
        const intro = screen.getByTestId('contact-intro');
        expect(intro).toHaveTextContent(/^Running a small business and need a website/);
        // Alex commits to replying to website inquiries within one business day.
        expect(intro).toHaveTextContent("I'll reply personally within one business day.");
        expect(intro).not.toHaveTextContent(/a role on your team/);
        expect(intro.textContent).not.toMatch(/\u2014/);
    });

    it('keeps the reply-time promise to website inquiries only', () => {
        renderPage();
        expect(screen.getByTestId('contact-intro')).not.toHaveTextContent(/business day/i);
    });
});
