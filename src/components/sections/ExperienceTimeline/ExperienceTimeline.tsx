import React from 'react';
import { Box, Typography } from '@mui/material';
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading';
import { RevealSection } from '../../ui/RevealSection/RevealSection';
import { EXPERIENCE } from '../../../data/experience';
import { colors, mist, tealAlpha } from '../../../styles/tokens';

const proseSx = {
    color: mist(0.8),
    maxWidth: { xs: '70ch', lg: 'none' },
    fontSize: { xs: '1rem', md: '1.125rem' },
} as const;

/**
 * Large screens: two columns per role so the text doesn't stop halfway across the panel.
 * Roles with results put the summary under the title and the results on the right;
 * roles without results put the summary on the right.
 */
const jobGridSx = (hasHighlights: boolean) =>
    ({
        flex: 1,
        minWidth: 0,
        display: { lg: 'grid' },
        gridTemplateColumns: { lg: 'minmax(0, 2fr) minmax(0, 3fr)' },
        gridTemplateAreas: {
            lg: hasHighlights ? '"head results" "summary results"' : '"head summary"',
        },
        gridTemplateRows: { lg: hasHighlights ? 'auto 1fr' : 'auto' },
        columnGap: { lg: 6 },
        alignItems: 'start',
    }) as const;

export const ExperienceTimeline = () => (
    <Box id="experience">
        <RevealSection>
            <SectionHeading>Experience</SectionHeading>
        </RevealSection>
        <Box sx={{ position: 'relative' }}>
            <Box
                sx={{
                    position: 'absolute',
                    left: { xs: 5, md: 20 },
                    top: 8,
                    bottom: 8,
                    width: '2px',
                    background: `linear-gradient(to bottom, ${colors.teal}, ${tealAlpha(0.15)})`,
                    zIndex: 0,
                }}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                {EXPERIENCE.map((job, i) => (
                    <RevealSection key={i} delay={i * 60}>
                        <Box
                            sx={{
                                display: 'flex',
                                gap: { xs: 2, md: 5 },
                                position: 'relative',
                                pb: job.highlights ? { xs: 4, md: 5 } : { xs: 3, md: 3.5 },
                            }}
                        >
                            <Box
                                sx={{
                                    flexShrink: 0,
                                    width: { xs: 12, md: 42 },
                                    display: 'flex',
                                    justifyContent: 'center',
                                    pt: '5px',
                                    zIndex: 1,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 12,
                                        height: 12,
                                        borderRadius: '50%',
                                        backgroundColor: i === 0 ? colors.teal : tealAlpha(0.4),
                                        border: `2px solid ${i === 0 ? colors.teal : tealAlpha(0.5)}`,
                                        boxShadow: i === 0 ? `0 0 12px ${tealAlpha(0.6)}` : 'none',
                                        mt: '2px',
                                    }}
                                />
                            </Box>
                            <Box sx={jobGridSx(Boolean(job.highlights))}>
                                <Box sx={{ gridArea: 'head' }}>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'baseline',
                                            columnGap: 1.5,
                                            rowGap: 0.25,
                                            mb: 0.5,
                                        }}
                                    >
                                        <Typography
                                            component="h3"
                                            sx={{
                                                color: colors.text,
                                                fontWeight: 700,
                                                fontSize: { xs: '1.1rem', md: '1.25rem', lg: '1.35rem' },
                                            }}
                                        >
                                            {job.title}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                color: colors.teal,
                                                fontSize: { xs: '1rem', md: '1.1rem' },
                                                fontWeight: 500,
                                            }}
                                        >
                                            {job.company}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        sx={{ color: mist(0.65), fontSize: { xs: '0.875rem', md: '0.95rem' }, mb: 1 }}
                                    >
                                        {job.period}
                                    </Typography>
                                </Box>
                                <Typography
                                    variant="body1"
                                    sx={{ ...proseSx, gridArea: 'summary', mt: { lg: job.highlights ? 0 : '3px' } }}
                                >
                                    {job.description}
                                </Typography>
                                {job.highlights && (
                                    <Box
                                        component="ul"
                                        sx={{
                                            m: 0,
                                            mt: { xs: 1.5, lg: '3px' },
                                            pl: { xs: 2, md: 2.5 },
                                            ...proseSx,
                                            gridArea: 'results',
                                        }}
                                    >
                                        {job.highlights.map((item) => (
                                            <Typography
                                                key={item}
                                                component="li"
                                                variant="body1"
                                                sx={{
                                                    mb: 0.75,
                                                    fontSize: 'inherit',
                                                    '&::marker': { color: colors.teal },
                                                }}
                                            >
                                                {item}
                                            </Typography>
                                        ))}
                                    </Box>
                                )}
                            </Box>
                        </Box>
                    </RevealSection>
                ))}
            </Box>
        </Box>
    </Box>
);
