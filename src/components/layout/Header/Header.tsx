import {
    AppBar,
    Box,
    Button,
    Container,
    Menu,
    MenuItem,
    Toolbar,
    Tooltip,
    Typography,
    IconButton,
} from '@mui/material';
import React from 'react';
import { useScrolled } from '../../../hooks/useScrolled';
import { useActiveSection } from '../../../hooks/useActiveSection';
import { Logo } from '../../ui/Logo/Logo';
import { SocialLinks } from '../../ui/SocialLinks/SocialLinks';
import { useLocation } from 'react-router';
import { NAV_LINKS, SECTION_IDS, pageNavId } from '../../../constants/nav';
import { LinkBehavior } from '../../ui/LinkBehavior/LinkBehavior';
import { useMotion } from '../../../context/MotionContext';
import AnimationIcon from '@mui/icons-material/Animation';
import { colors, mist, tealAlpha } from '../../../styles/tokens';
import { PAGE_MAX_WIDTH, pageGutterSx } from '../../../styles/shared';

/**
 * Phones and tablets without a mouse: hover effects never fire there, so the toggle would do nothing.
 * `pointer: coarse` keeps it on desktops that report no pointer at all (e.g. headless browsers).
 * Hidden with CSS rather than a JS media query so the prerendered markup matches every device.
 */
const TOUCH_ONLY_QUERY = '(hover: none) and (pointer: coarse)';
const buttonFontSize = 18;

export const Header = () => {
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const scrolled = useScrolled();
    const activeSection = useActiveSection(SECTION_IDS);
    const pageId = pageNavId(useLocation().pathname);
    const { hoverEnabled, toggleHover } = useMotion();
    const hoverLabel = hoverEnabled ? 'Disable hover effects' : 'Enable hover effects';

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    return (
        <AppBar
            position="sticky"
            sx={{
                top: 0,
                color: colors.text,
                bgcolor: scrolled ? 'rgba(6, 12, 20, 0.75)' : 'transparent',
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? `1px solid ${tealAlpha(0.15)}` : '1px solid transparent',
                boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : 'none',
                transition:
                    'background-color 0.35s ease, backdrop-filter 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
            }}
        >
            <Container maxWidth={false} sx={{ ...pageGutterSx, maxWidth: PAGE_MAX_WIDTH, mx: 'auto' }}>
                <Toolbar disableGutters sx={{ py: 1.5 }}>
                    <Box
                        component={LinkBehavior}
                        href="/"
                        aria-label="Home"
                        sx={{ mr: 5, display: { xs: 'none', md: 'flex' }, lineHeight: 0 }}
                    >
                        <Logo size={72} />
                    </Box>

                    {/* Only one of the two "Primary" navs is displayed at a time (phones vs md and up). */}
                    <Box component="nav" aria-label="Primary" sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="Open navigation menu"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            aria-expanded={Boolean(anchorElNav)}
                            onClick={(e) => setAnchorElNav(e.currentTarget)}
                            sx={{ mr: 2 }}
                        >
                            <Typography>&#9776;</Typography>
                        </IconButton>

                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            disableScrollLock
                            slotProps={{
                                paper: {
                                    sx: {
                                        backgroundColor: 'rgba(6, 12, 20, 0.95)',
                                        backdropFilter: 'blur(16px)',
                                        border: `1px solid ${tealAlpha(0.2)}`,
                                        color: colors.text,
                                        mt: 0.5,
                                    },
                                },
                            }}
                            sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                            {NAV_LINKS.map(({ label, href }) => (
                                <MenuItem
                                    key={label}
                                    component={LinkBehavior}
                                    href={href}
                                    onClick={handleCloseNavMenu}
                                    sx={{
                                        color: colors.text,
                                        fontSize: '1.1rem',
                                        ...(hoverEnabled && { '&:hover': { backgroundColor: tealAlpha(0.12) } }),
                                    }}
                                >
                                    {label}
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>

                    <Box
                        component={LinkBehavior}
                        href="/"
                        aria-label="Home"
                        sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, lineHeight: 0 }}
                    >
                        <Logo size={60} />
                    </Box>

                    <Box component="nav" aria-label="Primary" sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {NAV_LINKS.map(({ label, href, sectionId }) => {
                            const isActive = pageId ? sectionId === pageId : activeSection === sectionId;
                            return (
                                <Button
                                    key={label}
                                    href={href}
                                    sx={{
                                        my: 2,
                                        display: 'block',
                                        fontSize: buttonFontSize,
                                        color: isActive ? colors.teal : mist(0.75),
                                        fontWeight: isActive ? 700 : 400,
                                        position: 'relative',
                                        transition: hoverEnabled ? 'color 0.2s ease' : 'none',
                                        ...(hoverEnabled && { '&:hover': { color: colors.teal } }),
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: 6,
                                            left: '50%',
                                            transform: isActive
                                                ? 'translateX(-50%) scaleX(1)'
                                                : 'translateX(-50%) scaleX(0)',
                                            width: '60%',
                                            height: '2px',
                                            backgroundColor: colors.teal,
                                            transition: 'transform 0.25s ease',
                                            transformOrigin: 'center',
                                        },
                                    }}
                                >
                                    {label}
                                </Button>
                            );
                        })}
                    </Box>

                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        <SocialLinks iconSize={30} />
                    </Box>

                    <Tooltip title={hoverLabel}>
                        <IconButton
                            data-testid="toggleHoverTheme"
                            onClick={toggleHover}
                            aria-label={hoverLabel}
                            sx={{ ml: 1, width: 44, height: 44, [`@media ${TOUCH_ONLY_QUERY}`]: { display: 'none' } }}
                        >
                            {/* A quiet motion icon in muted gray, so it doesn't read as an "AI" button. */}
                            <AnimationIcon
                                sx={{
                                    fontSize: 22,
                                    color: hoverEnabled ? mist(0.75) : mist(0.4),
                                    transition: 'color 0.2s ease',
                                }}
                            />
                        </IconButton>
                    </Tooltip>
                </Toolbar>
            </Container>
        </AppBar>
    );
};
