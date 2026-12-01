import React from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import { Card, ContactCta, RevealSection, SectionHeading } from '../../components';
import { WEB_DESIGN_SERVICES, WEB_DESIGN_SITES } from '../../data/webDesign';
import { panelSx, primaryButtonSx, secondaryButtonSx } from '../../styles/shared';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { colors, mist } from '../../styles/tokens';

const PAGE_TITLE = 'Website Design for Small Businesses | Alex Gagnon';

export const WebDesign = () => {
    useDocumentTitle(PAGE_TITLE);

    return (
        <Box color="text.primary" sx={{ display: 'flex', flexDirection: 'column', pb: 10 }}>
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
