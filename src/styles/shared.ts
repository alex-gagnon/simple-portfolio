import type { SxProps, Theme } from '@mui/material';
import { colors, tealAlpha } from './tokens';

/**
 * Inner padding of the section panels. Blocks that sit in line with the panels (e.g. the "Let's talk"
 * band) use it too, so their text starts at the same distance from the edge. src/index.css mirrors
 * these values for #experience's scroll margin.
 */
export const panelPadding = { xs: 2.5, sm: 4, md: 5, lg: 6 } as const;

/** Frosted-glass panel that wraps each top-level page section. */
export const panelSx: SxProps<Theme> = {
    background: 'rgba(6, 18, 32, 0.45)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 3,
    p: panelPadding,
    mb: { xs: 5, md: 7 },
};

/** Filled teal call-to-action button (e.g. "See my work"). */
export const primaryButtonSx = {
    backgroundColor: colors.teal,
    color: colors.ink,
    fontWeight: 600,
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
    fontSize: '1rem',
    px: 3,
    py: 1.25,
    '&:hover': { borderColor: colors.teal, backgroundColor: tealAlpha(0.1) },
} as const;

/**
 * Width cap shared by the header bar and the page content, so the logo lines up with the content's
 * left edge. 1360px of content on wide screens keeps text lines readable at 1920px and up.
 */
export const PAGE_MAX_WIDTH = 1440;
export const pageGutterSx = { px: { xs: 2, sm: 3, md: 4, lg: 5 } } as const;

/** Visually hidden until it receives keyboard focus (the "Skip to content" link). */
export const skipLinkSx = {
    position: 'absolute',
    left: 16,
    top: 0,
    zIndex: 2000,
    px: 2,
    py: 1.5,
    borderRadius: 1,
    backgroundColor: colors.teal,
    color: colors.ink,
    fontWeight: 600,
    textDecoration: 'none',
    transform: 'translateY(-120%)',
    '&:focus, &:focus-visible': { transform: 'translateY(12px)' },
} as const;

/** Hidden on screen but read by screen readers, e.g. a link's "(opens in a new tab)" hint. */
export const visuallyHiddenSx = {
    position: 'absolute',
    width: '1px',
    height: '1px',
    p: 0,
    m: '-1px',
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap',
    border: 0,
} as const;
