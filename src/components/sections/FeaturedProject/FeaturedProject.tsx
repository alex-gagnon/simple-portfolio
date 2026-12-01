import type { FC } from 'react';
import React from 'react';
import { Box, Button, Chip, Typography } from '@mui/material';
import { useMotion } from '../../../context/MotionContext';
import type { FeaturedProjectData } from '../../../data/projects';
import { colors, mist, tealAlpha } from '../../../styles/tokens';

const subheadSx = {
    color: colors.teal,
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.8rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    mb: 1,
} as const;

const bodySx = { color: 'rgba(232, 238, 244, 0.88)', lineHeight: 1.7 } as const;

const FEATURED_COLUMNS = { xs: '1fr', md: '7fr 5fr', lg: '1fr 1fr', xl: '7fr 5fr' } as const;

/** "What's next" callout, rendered in one of two spots depending on screen width (the other copy is display: none). */
const WhatsNext = ({
    text,
    display,
    sx,
}: {
    text: string;
    display: Record<string, string>;
    sx?: Record<string, unknown>;
}) => (
    <Box
        sx={{
            display,
            p: 2,
            borderRadius: 1.5,
            border: `1px dashed ${tealAlpha(0.4)}`,
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            ...sx,
        }}
    >
        <Typography component="h4" sx={subheadSx}>
            What's next
        </Typography>
        <Typography variant="body2" sx={bodySx}>
            {text}
        </Typography>
    </Box>
);

export const FeaturedProject: FC<FeaturedProjectData> = ({
    title,
    tagline,
    problem,
    howItWorks,
    results,
    next,
    stack,
    demo,
    linkLabel = 'Try it live',
    image,
}) => {
    const { hoverEnabled } = useMotion();

    return (
        <Box
            component="article"
            aria-labelledby="featured-project-title"
            sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${tealAlpha(0.3)}`,
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                p: { xs: 2.5, sm: 4 },
            }}
        >
            <Box
                sx={{
                    display: 'grid',
                    // Phones: title, screenshot, story. Wider: title and story on the left, the proof
                    // column on the right spanning both rows so the screenshot starts at the top.
                    gridTemplateAreas: { xs: '"header" "proof" "story"', md: '"header proof" "story proof"' },
                    gridTemplateColumns: FEATURED_COLUMNS,
                    gridTemplateRows: { md: 'auto 1fr' },
                    columnGap: { md: 5 },
                    rowGap: { xs: 3, md: 3 },
                }}
            >
                <Box sx={{ gridArea: 'header' }}>
                    <Chip
                        label="Featured project"
                        size="small"
                        sx={{
                            mb: 1.5,
                            backgroundColor: 'rgba(240, 192, 80, 0.12)',
                            color: colors.gold,
                            border: '1px solid rgba(240, 192, 80, 0.35)',
                            fontWeight: 600,
                        }}
                    />
                    <Typography
                        id="featured-project-title"
                        variant="h4"
                        component="h3"
                        sx={{ color: colors.gold, fontWeight: 700, mb: 1 }}
                    >
                        {title}
                    </Typography>
                    <Typography variant="body1" sx={{ ...bodySx, fontSize: '1.1rem', color: colors.text, mb: 0 }}>
                        {tagline}
                    </Typography>
                </Box>

                {/* Story */}
                <Box sx={{ gridArea: 'story', minWidth: 0 }}>
                    <Typography component="h4" sx={subheadSx}>
                        The problem
                    </Typography>
                    <Typography variant="body2" sx={{ ...bodySx, mb: 3 }}>
                        {problem}
                    </Typography>

                    <Typography component="h4" sx={subheadSx}>
                        How it works
                    </Typography>
                    <Box component="ul" sx={{ m: 0, mb: 3, pl: 2.5 }}>
                        {howItWorks.map(({ label, text }) => (
                            <Typography key={label} component="li" variant="body2" sx={{ ...bodySx, mb: 1.25 }}>
                                <Box component="strong" sx={{ color: colors.text, fontWeight: 600 }}>
                                    {label}.
                                </Box>{' '}
                                {text}
                            </Typography>
                        ))}
                    </Box>
                    {/* Very wide screens: the right column gets tall, so "What's next" moves left to balance it */}
                    {next && <WhatsNext text={next} display={{ xs: 'none', xl: 'block' }} />}
                </Box>

                {/* Proof */}
                <Box sx={{ gridArea: 'proof', minWidth: 0, alignSelf: 'start' }}>
                    {image && (
                        <Box
                            component="a"
                            href={demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-hidden="true"
                            tabIndex={-1}
                            sx={{ display: 'block', mb: 3 }}
                        >
                            <Box
                                component="img"
                                src={image}
                                alt={`Screenshot of ${title}`}
                                loading="lazy"
                                sx={{
                                    display: 'block',
                                    width: '100%',
                                    aspectRatio: '16 / 10',
                                    objectFit: 'cover',
                                    objectPosition: 'top',
                                    borderRadius: 1.5,
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    transition: hoverEnabled ? 'transform 0.3s ease' : 'none',
                                    ...(hoverEnabled && { '&:hover': { transform: 'scale(1.015)' } }),
                                }}
                            />
                        </Box>
                    )}

                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
                        {results.map(({ stat, label }) => (
                            <Box
                                key={stat}
                                sx={{
                                    p: 2,
                                    borderRadius: 1.5,
                                    backgroundColor: tealAlpha(0.08),
                                    borderTop: `2px solid ${colors.teal}`,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: '"Playfair Display", serif',
                                        fontWeight: 700,
                                        fontSize: '1.5rem',
                                        color: colors.gold,
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {stat}
                                </Typography>
                                <Typography variant="body2" sx={{ color: mist(0.8), mt: 0.5 }}>
                                    {label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    {next && <WhatsNext text={next} display={{ xs: 'block', xl: 'none' }} sx={{ mb: 3 }} />}

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                        {stack.split(' · ').map((item) => (
                            <Chip
                                key={item}
                                label={item}
                                size="small"
                                sx={{
                                    backgroundColor: mist(0.08),
                                    color: mist(0.8),
                                    border: `1px solid ${mist(0.15)}`,
                                }}
                            />
                        ))}
                    </Box>

                    <Button
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        disableElevation
                        sx={{
                            backgroundColor: colors.teal,
                            color: colors.ink,
                            fontWeight: 600,
                            textTransform: 'none',
                            '&:hover': { backgroundColor: colors.tealHover },
                        }}
                    >
                        {linkLabel}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};
