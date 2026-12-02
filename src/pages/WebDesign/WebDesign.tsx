import React from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import { Card, ContactCta, RevealSection, SectionHeading } from '../../components';
import {
    WEB_DESIGN_ABOUT,
    WEB_DESIGN_COMMITMENTS,
    WEB_DESIGN_SERVICES,
    WEB_DESIGN_SITES,
    WEB_DESIGN_STARTING_POINTS,
} from '../../data/webDesign';
import { panelSx, primaryButtonSx, secondaryButtonSx } from '../../styles/shared';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { colors, mist, tealAlpha } from '../../styles/tokens';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import WebOutlinedIcon from '@mui/icons-material/WebOutlined';

const PAGE_TITLE = 'Website Design for Small Businesses | Alex Gagnon';

const STARTING_POINT_ICONS = {
    new: WebOutlinedIcon,
    refresh: AutorenewOutlinedIcon,
    fixes: BuildOutlinedIcon,
    design: PaletteOutlinedIcon,
} as const;

const bodyTextSx = { color: mist(0.85), lineHeight: 1.75, fontSize: { xs: '1rem', md: '1.075rem' } } as const;

export const WebDesign = () => {
    useDocumentTitle(PAGE_TITLE);

    return (
        <Box color="text.primary" sx={{ display: 'flex', flexDirection: 'column' }}>
            {/* Intro */}
            <Box sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 6, md: 8 }, maxWidth: 860 }}>
                <Typography
                    sx={{
                        color: colors.teal,
                        fontWeight: 600,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        fontSize: '0.85rem',
                        mb: 2,
                    }}
                >
                    Web design · New Hampshire Seacoast
                </Typography>
                <Typography
                    variant="h1"
                    sx={{ fontSize: { xs: '2.4rem', sm: '3rem', md: '3.6rem' }, mb: 3, color: colors.text }}
                >
                    Websites for{' '}
                    <Box component="span" sx={{ color: colors.gold }}>
                        small businesses
                    </Box>
                    .
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, color: mist(0.85), mb: 4, maxWidth: '62ch' }}
                >
                    I design and build websites for small businesses, from wedding officiants and dog trainers to online
                    shops. You get a site that looks great on every phone, helps customers find you and get in touch,
                    and that you can update yourself.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Button href="/contact?topic=website" variant="contained" disableElevation sx={primaryButtonSx}>
                        Tell me about your project
                    </Button>
                    <Button href="#work" variant="outlined" sx={secondaryButtonSx}>
                        See recent work
                    </Button>
                </Box>
            </Box>

            {/* Recent work */}
            <Box id="work" component="section" sx={panelSx}>
                <RevealSection>
                    <SectionHeading>Recent Work</SectionHeading>
                    <Typography variant="body1" sx={{ mb: 4, maxWidth: '70ch' }}>
                        Each site is shaped around what the business needs it to do, whether that's getting couples to
                        call, booking consults, or selling products.
                    </Typography>
                </RevealSection>
                <Grid container spacing={3}>
                    {WEB_DESIGN_SITES.map((site, i) => (
                        <Grid key={site.title} size={{ xs: 12, md: 4 }}>
                            <RevealSection delay={i * 80} sx={{ height: '100%' }}>
                                <Card {...site} stack={site.features} />
                            </RevealSection>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Who you'll be working with + what you can count on */}
            <Box sx={panelSx}>
                <Grid container spacing={{ xs: 5, lg: 8 }}>
                    <Grid size={{ xs: 12, lg: 7 }}>
                        <RevealSection>
                            <Box component="section" id="working-with-me">
                                <SectionHeading>Who you&apos;ll be working with</SectionHeading>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: { xs: 'column', sm: 'row' },
                                        alignItems: 'flex-start',
                                        gap: { xs: 3, sm: 4 },
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src="/alex-gagnon-avatar.webp"
                                        alt="Alex Gagnon"
                                        loading="lazy"
                                        width={128}
                                        height={128}
                                        sx={{
                                            flexShrink: 0,
                                            display: 'block',
                                            width: { xs: 104, md: 128 },
                                            height: { xs: 104, md: 128 },
                                            borderRadius: '50%',
                                            border: `2px solid ${tealAlpha(0.6)}`,
                                            boxShadow: `0 0 0 6px ${tealAlpha(0.08)}`,
                                        }}
                                    />
                                    <Box>
                                        {WEB_DESIGN_ABOUT.map((paragraph, i) => (
                                            <Typography
                                                key={paragraph}
                                                variant="body1"
                                                sx={{ ...bodyTextSx, maxWidth: '62ch', mt: i === 0 ? 0 : 2 }}
                                            >
                                                {paragraph}
                                            </Typography>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        </RevealSection>
                    </Grid>
                    <Grid size={{ xs: 12, lg: 5 }}>
                        <RevealSection delay={100}>
                            <Box component="section" id="commitments">
                                <SectionHeading>What you can count on</SectionHeading>
                                <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2 }}>
                                    {WEB_DESIGN_COMMITMENTS.map((item) => (
                                        <Box
                                            component="li"
                                            key={item}
                                            sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}
                                        >
                                            <CheckCircleOutlineOutlinedIcon
                                                aria-hidden="true"
                                                sx={{ color: colors.teal, fontSize: 22, mt: '3px', flexShrink: 0 }}
                                            />
                                            <Typography variant="body1" sx={bodyTextSx}>
                                                {item}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </RevealSection>
                    </Grid>
                </Grid>
            </Box>

            {/* Where are you starting from? */}
            <Box id="starting-points" component="section" sx={panelSx}>
                <RevealSection>
                    <SectionHeading>Where are you starting from?</SectionHeading>
                    <Typography variant="body1" sx={{ ...bodyTextSx, mb: 3, maxWidth: '70ch' }}>
                        {WEB_DESIGN_STARTING_POINTS.intro}
                    </Typography>
                </RevealSection>
                <Grid container spacing={2} component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                    {WEB_DESIGN_STARTING_POINTS.options.map(({ key, text }, i) => {
                        const Icon = STARTING_POINT_ICONS[key];
                        return (
                            <Grid key={key} size={{ xs: 12, sm: 6, lg: 3 }} component="li">
                                <RevealSection delay={i * 80} sx={{ height: '100%' }}>
                                    <Box
                                        sx={{
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 2,
                                            p: 2.5,
                                            borderRadius: 2,
                                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                            border: '1px solid rgba(255, 255, 255, 0.07)',
                                        }}
                                    >
                                        <Box
                                            aria-hidden="true"
                                            sx={{
                                                flexShrink: 0,
                                                width: 44,
                                                height: 44,
                                                borderRadius: '50%',
                                                display: 'grid',
                                                placeItems: 'center',
                                                backgroundColor: tealAlpha(0.12),
                                                border: `1px solid ${tealAlpha(0.35)}`,
                                            }}
                                        >
                                            <Icon sx={{ color: colors.teal, fontSize: 22 }} />
                                        </Box>
                                        <Typography sx={{ color: colors.text, fontWeight: 500, lineHeight: 1.5 }}>
                                            {text}
                                        </Typography>
                                    </Box>
                                </RevealSection>
                            </Grid>
                        );
                    })}
                </Grid>
                <RevealSection>
                    <Typography
                        variant="body1"
                        sx={{
                            ...bodyTextSx,
                            color: colors.text,
                            mt: 4,
                            pl: 2.5,
                            maxWidth: '75ch',
                            borderLeft: `3px solid ${colors.gold}`,
                        }}
                    >
                        {WEB_DESIGN_STARTING_POINTS.outro}
                    </Typography>
                </RevealSection>
            </Box>

            {/* What you get */}
            <Box id="services" component="section" sx={panelSx}>
                <RevealSection>
                    <SectionHeading>What You Get</SectionHeading>
                </RevealSection>
                <Grid container spacing={3}>
                    {WEB_DESIGN_SERVICES.map(({ title, description }, i) => (
                        <Grid key={title} size={{ xs: 12, sm: 6, lg: 3 }}>
                            <RevealSection delay={i * 80} sx={{ height: '100%' }}>
                                <Box
                                    sx={{
                                        height: '100%',
                                        p: 3,
                                        borderRadius: 2,
                                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                        border: '1px solid rgba(255, 255, 255, 0.07)',
                                        borderTop: `2px solid ${colors.teal}`,
                                    }}
                                >
                                    <Typography
                                        component="h3"
                                        sx={{ color: colors.text, fontWeight: 600, fontSize: '1.1rem', mb: 1 }}
                                    >
                                        {title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: mist(0.8), lineHeight: 1.7 }}>
                                        {description}
                                    </Typography>
                                </Box>
                            </RevealSection>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            <ContactCta
                heading="Tell me about your project"
                text="Share a bit about your business and what you'd like your website to do, and I'll get back to you. Based on the New Hampshire Seacoast."
                buttonLabel="Start the conversation"
                href="/contact?topic=website"
            />
        </Box>
    );
};
