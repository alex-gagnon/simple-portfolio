import type { FC } from 'react';
import React from 'react';
import { useMotion } from '../../../context/MotionContext';
import {
    Card as MuiCard,
    CardContent,
    CardActions,
    CardHeader,
    CardMedia,
    Chip,
    Button,
    Box,
    Typography,
} from '@mui/material';
import type { Project } from '../../../data/projects';
import { colors, mist, tealAlpha } from '../../../styles/tokens';

export const Card: FC<Project> = ({
    title,
    description,
    demo,
    github,
    stack,
    inProgress,
    linkLabel = 'Demo',
    image,
}: Project) => {
    const { hoverEnabled } = useMotion();
    const stackItems = stack.split(' · ');

    const screenshot = image ? (
        <CardMedia
            component="img"
            image={image}
            alt={`Screenshot of ${title}`}
            loading="lazy"
            sx={{
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                objectPosition: 'top',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                transition: hoverEnabled ? 'opacity 0.3s ease' : 'none',
                opacity: 0.92,
                ...(hoverEnabled && { '&:hover': { opacity: 1 } }),
            }}
        />
    ) : null;

    return (
        <MuiCard
            sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'white',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: hoverEnabled ? 'all 0.3s ease' : 'none',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                ...(hoverEnabled && {
                    '&:hover': {
                        transform: 'translateY(-6px)',
                        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.5)',
                        border: `1px solid ${tealAlpha(0.35)}`,
                    },
                }),
            }}
        >
            {screenshot && demo ? (
                <Box
                    component="a"
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-hidden="true"
                    tabIndex={-1}
                    sx={{ display: 'block' }}
                >
                    {screenshot}
                </Box>
            ) : (
                screenshot
            )}
            <CardHeader
                // Title sits right on top of its description, not a full section gap away.
                sx={{ pb: 0 }}
                title={
                    <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                            color: colors.text,
                            fontWeight: 600,
                        }}
                    >
                        {title}
                    </Typography>
                }
                action={
                    inProgress ? (
                        <Chip
                            label="In Progress"
                            size="small"
                            sx={{
                                backgroundColor: '#ff9800',
                                color: 'white',
                                fontWeight: 500,
                            }}
                        />
                    ) : undefined
                }
            />
            <CardContent sx={{ flexGrow: 1, pt: 1 }}>
                <Typography
                    variant="body2"
                    sx={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        lineHeight: 1.6,
                    }}
                >
                    {description}
                </Typography>
            </CardContent>
            <CardContent>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {stackItems.map((item) => (
                        <Chip
                            key={item}
                            label={item}
                            size="small"
                            sx={{
                                backgroundColor: mist(0.08),
                                color: mist(0.8),
                                border: `1px solid ${mist(0.15)}`,
                                maxWidth: 'none',
                            }}
                        />
                    ))}
                </Box>
            </CardContent>
            <CardActions sx={{ gap: 1, pt: 0 }}>
                {demo && (
                    <Button
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        size="small"
                        sx={{
                            color: colors.teal,
                            borderColor: tealAlpha(0.5),
                            fontWeight: 500,
                            '&:hover': {
                                backgroundColor: tealAlpha(0.1),
                                borderColor: colors.teal,
                            },
                        }}
                    >
                        {linkLabel}
                    </Button>
                )}
                {github && (
                    <Button
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        size="small"
                        sx={{
                            color: colors.teal,
                            borderColor: tealAlpha(0.5),
                            fontWeight: 500,
                            '&:hover': {
                                backgroundColor: tealAlpha(0.1),
                                borderColor: colors.teal,
                            },
                        }}
                    >
                        GitHub
                    </Button>
                )}
            </CardActions>
        </MuiCard>
    );
};
