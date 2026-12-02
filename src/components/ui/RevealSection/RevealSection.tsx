import React from 'react';
import type { SxProps, Theme } from '@mui/material';
import { Box } from '@mui/material';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

interface RevealSectionProps {
    children: React.ReactNode;
    delay?: number;
    sx?: SxProps<Theme>;
    component?: React.ElementType;
}

/**
 * Content that fades and slides in when it scrolls into view. It renders visible (prerendered HTML,
 * no JavaScript, reduced motion, already on screen); see useScrollReveal for when it animates.
 */
export const RevealSection = ({ children, delay = 0, sx, component }: RevealSectionProps) => {
    const ref = useScrollReveal();

    return (
        <Box
            ref={ref}
            component={component ?? 'div'}
            data-reveal=""
            sx={[
                {
                    '&[data-reveal="hidden"]': { opacity: 0, transform: 'translateY(28px)' },
                    '&[data-reveal="in"]': {
                        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
                    },
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            {children}
        </Box>
    );
};
