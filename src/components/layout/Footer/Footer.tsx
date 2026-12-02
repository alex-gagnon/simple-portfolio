import React from 'react';
import { Box, Divider, Link, Typography } from '@mui/material';
import { SocialLinks } from '../../ui/SocialLinks/SocialLinks';
import { Logo } from '../../ui/Logo/Logo';
import { NAV_LINKS } from '../../../constants/nav';
import { useMotion } from '../../../context/MotionContext';
import { colors, mist, tealAlpha } from '../../../styles/tokens';

/** Padding (not bigger text) so each small footer link is at least 24px tall to tap. */
const tapTargetSx = { display: 'inline-block', py: 0.75, px: 0.75, whiteSpace: 'nowrap' } as const;

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
    const { hoverEnabled } = useMotion();
    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: '#051622',
                padding: { xs: '3rem 1.5rem 2rem', md: '4rem 2rem 2.5rem' },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
            }}
        >
            {/* Logo */}
            <Link
                href="/"
                aria-label="Home"
                sx={{ lineHeight: 0, opacity: 0.9, ...(hoverEnabled && { '&:hover': { opacity: 1 } }) }}
            >
                <Logo size={64} />
            </Link>

            {/* Nav links */}
            <Box
                component="nav"
                aria-label="Footer"
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    columnGap: { xs: 1, md: 3 },
                    // Phones: wrap as an even 3 + 2 instead of leaving "Contact" alone on the second line.
                    maxWidth: { xs: 320, sm: 'none' },
                }}
            >
                {NAV_LINKS.map(({ label, href }) => (
                    <Link
                        key={label}
                        href={href}
                        underline="none"
                        sx={{
                            ...tapTargetSx,
                            color: mist(0.6),
                            fontSize: '0.95rem',
                            letterSpacing: '0.04em',
                            transition: hoverEnabled ? 'color 0.2s ease' : 'none',
                            ...(hoverEnabled && { '&:hover': { color: colors.teal } }),
                        }}
                    >
                        {label}
                    </Link>
                ))}
            </Box>

            {/* Social links */}
            <SocialLinks iconSize={22} gap={2} />

            <Divider sx={{ width: '100%', maxWidth: 480, borderColor: tealAlpha(0.12) }} />

            {/* Bottom row */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'center',
                    gap: { xs: 1, sm: 3 },
                }}
            >
                <Typography sx={{ color: mist(0.6), fontSize: '0.82rem' }}>© {CURRENT_YEAR} Alex Gagnon</Typography>
                <Link
                    href="mailto:admin@alex-gagnon.com"
                    underline="none"
                    sx={{
                        ...tapTargetSx,
                        color: mist(0.6),
                        fontSize: '0.82rem',
                        transition: hoverEnabled ? 'color 0.2s ease' : 'none',
                        ...(hoverEnabled && { '&:hover': { color: colors.teal } }),
                    }}
                >
                    admin@alex-gagnon.com
                </Link>
            </Box>
        </Box>
    );
};
