import React from 'react';
import { render, screen } from '@testing-library/react';
import Portfolio from './Portfolio';
import { MockTheme } from './MockTheme';

test('renders the site shell: header, main content area, and footer', () => {
    render(
        <MockTheme>
            <Portfolio />
        </MockTheme>,
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
});
