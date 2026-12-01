import React from 'react';
import { Box, Grid, Paper, Chip, Typography } from '@mui/material';
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading';
import { RevealSection } from '../../ui/RevealSection/RevealSection';
import { HIGHLIGHTS } from '../../../data/highlights';
import { useMotion } from '../../../context/MotionContext';
import { colors, mist, tealAlpha } from '../../../styles/tokens';

export const Highlights = () => {
    const { hoverEnabled } = useMotion();
    return (
        <RevealSection delay={120}>
            <SectionHeading>Highlights</SectionHeading>
            <Grid container spacing={2}>
                {HIGHLIGHTS.map((card, i) => (
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={i}>
                        <RevealSection delay={i * 90} sx={{ height: '100%' }}>
                            <Paper
                                sx={{
                                    p: { xs: 3, md: 3.5 },
                                    height: '100%',
                                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.07)',
                                    borderTop: `2px solid ${tealAlpha(0.5)}`,
                                    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)',
                                    transition: hoverEnabled ? 'all 0.3s ease' : 'none',
                                    ...(hoverEnabled && {
                                        '&:hover': {
                                            backgroundColor: tealAlpha(0.07),
                                            borderTop: `2px solid ${colors.teal}`,
                                            transform: 'translateY(-3px)',
                                            boxShadow: `0 8px 32px ${tealAlpha(0.15)}`,
                                        },
                                    }),
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75, mb: 0.5 }}>
                                    <Typography
                                        sx={{
                                            fontFamily: "'Playfair Display', serif",
                                            fontSize: { xs: '2.5rem', md: '3rem' },
                                            fontWeight: 700,
                                            color: colors.gold,
                                            lineHeight: 1,
                                        }}
                                    >
                                        {card.stat}
                                    </Typography>
                                    <Typography sx={{ color: mist(0.6), fontSize: '1rem', fontWeight: 300 }}>
                                        {card.unit}
                                    </Typography>
                                </Box>
                                <Chip
                                    label={card.label}
                                    size="small"
                                    sx={{
                                        mb: 1.5,
                                        backgroundColor: tealAlpha(0.15),
                                        color: colors.teal,
                                        fontSize: '0.85rem',
                                        fontWeight: 600,
                                        border: `1px solid ${tealAlpha(0.25)}`,
                                    }}
                                />
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: mist(0.75),
                                    }}
                                >
                                    {card.detail}
                                </Typography>
                            </Paper>
                        </RevealSection>
                    </Grid>
                ))}
            </Grid>
        </RevealSection>
    );
};
