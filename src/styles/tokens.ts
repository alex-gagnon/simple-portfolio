/**
 * Design tokens. Every color the site uses comes from here (or from the MUI
 * theme, which is built from these), so a palette change happens in one place.
 */
export const colors = {
    /** Brand accent: links, buttons, focus borders. */
    teal: '#1ba098',
    /** Hover state for filled teal buttons. */
    tealHover: '#22b8ae',
    /** Highlight accent: the hero name, section headings, stat numbers. */
    gold: '#f0c050',
    /** Page background, and text on filled teal buttons. */
    ink: '#060c14',
    /** Primary text on the dark background (~15:1 contrast). */
    text: '#e8eef4',
    /** Secondary text, captions, helper text (~9:1 contrast). */
    textSecondary: '#9db4c8',
} as const;

/** The light blue-gray that muted text, borders, and chips are tinted from. */
const MIST = '200, 218, 235';
const TEAL_RGB = '27, 160, 152';

/** Muted text / border tint at a given opacity, e.g. `mist(0.7)`. */
export const mist = (alpha: number) => `rgba(${MIST}, ${alpha})`;

/** Teal at a given opacity, for tinted fills, borders, and glows. */
export const tealAlpha = (alpha: number) => `rgba(${TEAL_RGB}, ${alpha})`;

export const fonts = {
    body: "'Inter Variable', 'Inter', sans-serif",
    display: "'Playfair Display', serif",
} as const;
