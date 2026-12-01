import React from 'react';
import { ThemeProvider } from '@mui/material';
import { MemoryRouter } from 'react-router';
import { theme } from './theme';

/** Theme + router wrapper for component tests (links and the header need a router). */
export const MockTheme = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </MemoryRouter>
);
