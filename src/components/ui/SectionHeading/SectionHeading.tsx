import React from 'react';
import { Typography } from '@mui/material';
import { colors, tealAlpha } from '../../../styles/tokens';

interface Props {
    children: React.ReactNode;
}

export const SectionHeading = ({ children }: Props) => (
    <Typography
        component="h2"
        variant="h4"
        sx={{
            color: colors.gold,
            fontWeight: 'bold',
            mb: 4,
            pb: 1.5,
            borderBottom: `1px solid ${tealAlpha(0.3)}`,
            fontSize: { xs: '1.75rem', md: '2.25rem', lg: '2.75rem' },
        }}
    >
        {children}
    </Typography>
);
