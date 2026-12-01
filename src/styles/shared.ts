import type { SxProps, Theme } from '@mui/material';
import { colors, tealAlpha } from './tokens';

/** Frosted-glass panel that wraps each top-level page section. */
export const panelSx: SxProps<Theme> = {
    background: 'rgba(6, 18, 32, 0.45)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 3,
    p: { xs: 2.5, sm: 4, md: 5, lg: 6 },
    mb: { xs: 5, md: 7 },
};

/** Filled teal call-to-action button (e.g. "See my work"). */
export const primaryButtonSx = {
    backgroundColor: colors.teal,
    color: colors.ink,
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '1rem',
    px: 3,
    py: 1.25,
    '&:hover': { backgroundColor: colors.tealHover },
} as const;

/** Outlined teal button that sits next to a primary one (e.g. "Get in touch"). */
export const secondaryButtonSx = {
    color: colors.teal,
    borderColor: tealAlpha(0.6),
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '1rem',
    px: 3,
    py: 1.25,
    '&:hover': { borderColor: colors.teal, backgroundColor: tealAlpha(0.1) },
} as const;
