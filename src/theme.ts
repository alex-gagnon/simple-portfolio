import { createTheme } from '@mui/material/styles';
import { colors, fonts } from './styles/tokens';
import { LinkBehavior } from './components/ui/LinkBehavior/LinkBehavior';

export const theme = createTheme({
    typography: {
        htmlFontSize: 16,
        fontFamily: fonts.body,
        h1: { fontFamily: fonts.display },
        h2: { fontFamily: fonts.display },
        h3: { fontFamily: fonts.display },
        h4: { fontFamily: fonts.display },
        h5: { fontFamily: fonts.display },
        h6: { fontFamily: fonts.display },
        body1: {
            fontSize: '1.125rem', // 18px
            lineHeight: 1.65,
        },
        body2: {
            fontSize: '1rem', // 16px
        },
    },
    components: {
        MuiButtonBase: {
            defaultProps: { LinkComponent: LinkBehavior },
        },
        // Sentence case everywhere: MUI's default all-caps buttons read loud next to the rest of the type.
        MuiButton: {
            styleOverrides: { root: { textTransform: 'none' } },
        },
        MuiToggleButton: {
            styleOverrides: { root: { textTransform: 'none' } },
        },
        MuiLink: {
            defaultProps: { component: LinkBehavior },
            styleOverrides: {
                // Underlines follow the link's own color instead of the palette primary.
                root: { textDecorationColor: 'color-mix(in srgb, currentColor 45%, transparent)' },
            },
        },
    },
    palette: {
        primary: { main: colors.teal, contrastText: colors.ink },
        secondary: { main: colors.gold, contrastText: colors.ink },
        background: { default: colors.ink },
        text: {
            primary: colors.text,
            secondary: colors.textSecondary,
        },
    },
});
