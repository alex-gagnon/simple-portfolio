import React from 'react';
import { render, screen } from '@testing-library/react';
import { ContactCta } from './ContactCta';
import { MockTheme } from '../../../MockTheme';

describe('ContactCta', () => {
    it('renders the heading and links the button to the contact page', () => {
        render(
            <MockTheme>
                <ContactCta heading="Let's talk" text="Say hi" buttonLabel="Get in touch" href="/contact" />
            </MockTheme>,
        );
        expect(screen.getByRole('heading', { name: "Let's talk" })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '/contact');
    });
});
