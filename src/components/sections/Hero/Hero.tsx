import React from 'react';
import { Box, Button, Link, Typography } from '@mui/material';
import { primaryButtonSx, secondaryButtonSx } from '../../../styles/shared';
import { colors, mist, tealAlpha } from '../../../styles/tokens';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';

const HERO_FACTS = [
    { Icon: PlaceOutlinedIcon, text: 'New Hampshire Seacoast' },
    { Icon: FlightTakeoffIcon, text: 'Private pilot, working on my instrument rating' },
];

/**
 * Rendered size of the wide crop: 42% of the content column, which stops growing once the page hits
 * its max width. Keep in sync with the preload in index.html.
 */
export const HERO_WIDE_SIZES = '(min-width: 1440px) 572px, 42vw';

/**
 * The photo is the largest thing above the fold, so it loads first. Both photos are eager and the choice of
 * which one downloads is left to `<picture>` media queries, not JavaScript: the page is prerendered, so the
 * markup has to be the same whatever the screen size (a JS media query would differ between the build-time
 * render and the browser and break hydration). Below `md` the portrait resolves to a 1px placeholder and at
 * `md` and up the avatar does, so each screen downloads only the photo it shows.
 */
const HERO_IMAGE_LOADING = { loading: 'eager', fetchPriority: 'high' } as const;

/** Transparent 1x1 GIF: a hidden photo's source, so it costs no request. */
export const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/** Matches MUI's `md` breakpoint (900px), where the layout switches from the avatar to the portrait. */
const PHONE_MEDIA = '(max-width: 899.95px)';
const MD_UP_MEDIA = '(min-width: 900px)';

export const Hero = () => (
    <Box
        sx={{
            position: 'relative',
            pt: { xs: 10, md: 14, lg: 18 },
            pb: { xs: 8, md: 10 },
            '&::before': {
                content: '""',
                position: 'absolute',
                top: '40%',
                left: { xs: '50%', lg: '35%' },
                transform: 'translate(-50%, -50%)',
                width: '800px',
                height: '600px',
                background: `radial-gradient(ellipse at center, ${tealAlpha(0.1)} 0%, transparent 60%)`,
                pointerEvents: 'none',
                zIndex: 0,
            },
        }}
    >
        <Box
            sx={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: { md: 6, lg: 8 },
            }}
        >
            <Box sx={{ flex: 1, minWidth: 0 }}>
                {/* Phones: small round photo above the greeting */}
                <Box component="picture" sx={{ display: { xs: 'block', md: 'none' } }}>
                    <source media={MD_UP_MEDIA} srcSet={BLANK_IMAGE} />
                    <Box
                        component="img"
                        src="/alex-gagnon-avatar.webp"
                        alt="Alex Gagnon"
                        {...HERO_IMAGE_LOADING}
                        width={96}
                        height={96}
                        sx={{
                            display: 'block',
                            width: 96,
                            height: 96,
                            borderRadius: '50%',
                            border: `2px solid ${tealAlpha(0.6)}`,
                            mb: 3,
                        }}
                    />
                </Box>
                <Typography
                    component="h1"
                    variant="h2"
                    sx={{
                        mb: 2,
                        position: 'relative',
                        zIndex: 1,
                        fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4.75rem' },
                        maxWidth: { xs: '100%', lg: '900px' },
                        lineHeight: 1.12,
                    }}
                >
                    Hey there,{' '}
                    <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
                        I'm{' '}
                        <Box component="span" sx={{ fontWeight: 'bold', color: colors.gold }}>
                            Alex Gagnon
                        </Box>
                        .
                    </Box>
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        fontWeight: 300,
                        lineHeight: 1.8,
                        mb: 5,
                        position: 'relative',
                        zIndex: 1,
                        fontSize: { xs: '1.1rem', md: '1.3rem', lg: '1.5rem' },
                        maxWidth: '42em', // ~60 characters a line at this size
                        color: mist(0.88),
                    }}
                >
                    I build the software other engineers depend on: test platforms, CI tooling, and AI agents that turn
                    hours of manual work into minutes. I manage a 12-person engineering team at Vestmark that owns the
                    shared test platform for about a dozen product squads, and on my own time I built Pilot Regs, a RAG
                    app that answers FAA regulation questions in seconds.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, position: 'relative', zIndex: 1 }}>
                    <Button href="/projects" variant="contained" disableElevation sx={primaryButtonSx}>
                        See my work
                    </Button>
                    <Button href="/contact" variant="outlined" sx={secondaryButtonSx}>
                        Get in touch
                    </Button>
                </Box>
                <Typography variant="body2" sx={{ mt: 3, position: 'relative', zIndex: 1, color: mist(0.7) }}>
                    Need a website for your business?{' '}
                    {/* Vertical padding gives the inline link a 24px+ tap target without changing the line height. */}
                    <Link href="/web-design" sx={{ color: colors.gold, textUnderlineOffset: '3px', py: 0.75 }}>
                        See my web design work →
                    </Link>
                </Typography>
            </Box>

            {/* Tablet and up: photo beside the intro. Its column reaches the same right edge as the panels below. */}
            <Box
                sx={{
                    display: { xs: 'none', md: 'block' },
                    position: 'relative',
                    flexShrink: 0,
                    width: { md: 300, lg: '42%' },
                }}
            >
                <Box component="picture" sx={{ display: 'block' }}>
                    {/* Phones never show this photo */}
                    <source media={PHONE_MEDIA} srcSet={BLANK_IMAGE} />
                    {/* Laptops and up: wider crop that shows the mountains */}
                    <source
                        media="(min-width: 1200px)"
                        srcSet="/alex-gagnon-wide-800.webp 800w, /alex-gagnon-wide-1600.webp 1600w"
                        sizes={HERO_WIDE_SIZES}
                    />
                    <Box
                        component="img"
                        src="/alex-gagnon-480.webp"
                        srcSet="/alex-gagnon-480.webp 480w, /alex-gagnon-960.webp 960w"
                        sizes="300px"
                        alt="Alex Gagnon"
                        {...HERO_IMAGE_LOADING}
                        width={480}
                        height={600}
                        sx={{
                            display: 'block',
                            width: '100%',
                            height: 'auto',
                            aspectRatio: { md: '4 / 5', lg: '4 / 3' },
                            objectFit: 'cover',
                            borderRadius: 3,
                            border: `1px solid ${tealAlpha(0.35)}`,
                            boxShadow: `0 24px 60px rgba(0, 0, 0, 0.45), 0 0 0 6px ${tealAlpha(0.06)}`,
                        }}
                    />
                </Box>

                {/* A few quick facts, overlapping the photo's corner */}
                <Box
                    component="ul"
                    data-testid="hero-facts"
                    sx={{
                        display: { xs: 'none', lg: 'flex' },
                        flexDirection: 'column',
                        gap: 1.25,
                        position: 'absolute',
                        left: { lg: -40 },
                        bottom: { lg: -28 },
                        m: 0,
                        px: 2.5,
                        py: 2,
                        listStyle: 'none',
                        borderRadius: 2,
                        backgroundColor: 'rgba(6, 18, 32, 0.88)',
                        backdropFilter: 'blur(12px)',
                        border: `1px solid ${tealAlpha(0.35)}`,
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
                    }}
                >
                    {HERO_FACTS.map(({ Icon, text }) => (
                        <Box
                            component="li"
                            key={text}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.25,
                                color: mist(0.9),
                                fontSize: '0.95rem',
                            }}
                        >
                            <Icon sx={{ color: colors.teal, fontSize: 20 }} aria-hidden />
                            {text}
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    </Box>
);
