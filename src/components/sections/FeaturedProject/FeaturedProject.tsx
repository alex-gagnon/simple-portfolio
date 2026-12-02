import type { FC } from 'react';
import React from 'react';
import { Box, Button, Chip, Typography } from '@mui/material';
import { useMotion } from '../../../context/MotionContext';
import type { FeaturedProjectData } from '../../../data/projects';
import { colors, fonts, mist, tealAlpha } from '../../../styles/tokens';

const subheadSx = {
    color: colors.teal,
    fontFamily: fonts.body,
    fontSize: '0.8rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    mb: 1,
} as const;

const bodySx = { color: 'rgba(232, 238, 244, 0.88)', lineHeight: 1.7 } as const;

// Column ratios keep the story and proof columns about the same height. The page is capped at a max width,
// so very wide screens use the lg ratio too.
const FEATURED_COLUMNS = { xs: 'minmax(0, 1fr)', md: '7fr 5fr', lg: '1fr 1fr' } as const;
// With a screenshot the proof column is tall, so it spans the header row too. Without one it's shorter,
// so the header runs across both columns and the story and proof start level.
const AREAS_WITH_IMAGE = { md: '"header proof" "story proof"' } as const;
const AREAS_TEXT_ONLY = { md: '"header header" "story proof"' } as const;

/** "What's next" callout at the end of the proof column. */
const WhatsNext = ({ text, sx }: { text: string; sx?: Record<string, unknown> }) => (
    <Box
        sx={{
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

/** Small screens: the story and proof columns dissolve (display: contents) so their pieces can interleave. */
const ORDER = { header: 0, problem: 1, image: 2, how: 3, results: 4, flow: 5, next: 6, stack: 7, link: 8 } as const;
/** On small screens the grid's row gap spaces the pieces; from md up they sit in two columns and use margins. */
const blockGap = { xs: 0, md: 3 } as const;

const FlowList = ({ title, steps }: { title: string; steps: string[] }) => (
    <Box sx={{ order: ORDER.flow, mb: blockGap }}>
        <Typography component="h4" sx={subheadSx}>
            {title}
        </Typography>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {steps.map((step, i) => (
                <Box
                    component="li"
                    key={step}
                    sx={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1.5,
                        pb: i === steps.length - 1 ? 0 : 1.5,
                        // Thin connector between the numbered steps
                        ...(i < steps.length - 1 && {
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                left: 13,
                                top: 28,
                                bottom: 0,
                                width: '1px',
                                backgroundColor: tealAlpha(0.3),
                            },
                        }),
                    }}
                >
                    <Box
                        aria-hidden="true"
                        sx={{
                            flexShrink: 0,
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            color: colors.teal,
                            border: `1px solid ${tealAlpha(0.5)}`,
                            backgroundColor: tealAlpha(0.08),
                        }}
                    >
                        {i + 1}
                    </Box>
                    <Typography variant="body2" sx={{ ...bodySx, pt: 0.25 }}>
                        {step}
                    </Typography>
                </Box>
            ))}
        </Box>
    </Box>
);

export const FeaturedProject: FC<FeaturedProjectData> = ({
    id,
    chip,
    title,
    tagline,
    problem,
    howItWorks,
    results,
    flow,
    next,
    stack,
    demo,
    linkLabel = 'Try it live',
    image,
}) => {
    const { hoverEnabled } = useMotion();
    const titleId = `${id}-title`;

    const screenshot = image && (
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
                ...(hoverEnabled && demo && { '&:hover': { transform: 'scale(1.015)' } }),
            }}
        />
    );

    return (
        <Box
            component="article"
            aria-labelledby={titleId}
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
                    // Phones and tablets: one column read top to bottom (header, problem, screenshot,
                    // how it works, results, ...) via `order`. Wider: title and story on the left, the
                    // proof column on the right spanning both rows so the screenshot starts at the top.
                    gridTemplateAreas: image ? AREAS_WITH_IMAGE : AREAS_TEXT_ONLY,
                    gridTemplateColumns: FEATURED_COLUMNS,
                    gridTemplateRows: { md: 'auto 1fr' },
                    columnGap: { md: 5 },
                    rowGap: 3,
                }}
            >
                <Box sx={{ gridArea: { md: 'header' }, order: ORDER.header }}>
                    <Chip
                        label={chip}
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
                        id={titleId}
                        variant="h4"
                        component="h3"
                        sx={{ color: colors.gold, fontWeight: 700, mb: 1 }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ ...bodySx, fontSize: '1.1rem', color: colors.text, mb: 0, maxWidth: '70ch' }}
                    >
                        {tagline}
                    </Typography>
                </Box>

                {/* Story */}
                <Box sx={{ gridArea: { md: 'story' }, display: { xs: 'contents', md: 'block' }, minWidth: 0 }}>
                    <Box sx={{ order: ORDER.problem, mb: blockGap }}>
                        <Typography component="h4" sx={subheadSx}>
                            The problem
                        </Typography>
                        <Typography variant="body2" sx={bodySx}>
                            {problem}
                        </Typography>
                    </Box>

                    <Box sx={{ order: ORDER.how, mb: blockGap }}>
                        <Typography component="h4" sx={subheadSx}>
                            How it works
                        </Typography>
                        <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                            {howItWorks.map(({ label, text }) => (
                                <Typography key={label} component="li" variant="body2" sx={{ ...bodySx, mb: 1.25 }}>
                                    <Box component="strong" sx={{ color: colors.text, fontWeight: 600 }}>
                                        {label}.
                                    </Box>{' '}
                                    {text}
                                </Typography>
                            ))}
                        </Box>
                    </Box>
                </Box>

                {/* Proof */}
                <Box
                    sx={{
                        gridArea: { md: 'proof' },
                        display: { xs: 'contents', md: 'block' },
                        minWidth: 0,
                        alignSelf: 'start',
                    }}
                >
                    {screenshot &&
                        (demo ? (
                            <Box
                                component="a"
                                href={demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-hidden="true"
                                tabIndex={-1}
                                sx={{ display: 'block', order: ORDER.image, mb: blockGap }}
                            >
                                {screenshot}
                            </Box>
                        ) : (
                            <Box sx={{ order: ORDER.image, mb: blockGap }}>{screenshot}</Box>
                        ))}

                    <Box
                        sx={{
                            order: ORDER.results,
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 2,
                            mb: blockGap,
                        }}
                    >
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
                                        fontFamily: fonts.display,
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

                    {flow && <FlowList {...flow} />}

                    {next && <WhatsNext text={next} sx={{ order: ORDER.next, mb: blockGap }} />}

                    <Box
                        sx={{
                            order: ORDER.stack,
                            display: 'flex',
                            gap: 1,
                            flexWrap: 'wrap',
                            mb: demo ? blockGap : 0,
                        }}
                    >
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

                    {demo && (
                        <Box sx={{ order: ORDER.link }}>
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
                                    '&:hover': { backgroundColor: colors.tealHover },
                                }}
                            >
                                {linkLabel}
                            </Button>
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
};
