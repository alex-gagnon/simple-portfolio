import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import { SKILLS } from '../../../data/skills';
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading';
import { colors, mist } from '../../../styles/tokens';

/** Skills grouped into labeled chip rows; sits beside About Me in the About panel. */
export const SkillsGrid = () => (
    <Box>
        <SectionHeading>Skills & Tools</SectionHeading>
        <Box
            sx={{
                // CSS columns pack groups of different heights without the gaps a grid row leaves.
                columnCount: { xs: 1, sm: 2 },
                columnGap: { sm: 5 },
            }}
        >
            {Object.entries(SKILLS).map(([category, items]) => (
                <Box key={category} sx={{ breakInside: 'avoid', mb: 2.5 }}>
                    <Typography
                        component="h3"
                        sx={{
                            color: colors.teal,
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            mb: 1,
                        }}
                    >
                        {category}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                        {items.map((item) => (
                            <Chip
                                key={item}
                                label={item}
                                size="small"
                                sx={{
                                    backgroundColor: mist(0.07),
                                    color: mist(0.9),
                                    border: `1px solid ${mist(0.14)}`,
                                    fontSize: '0.85rem',
                                }}
                            />
                        ))}
                    </Box>
                </Box>
            ))}
        </Box>
    </Box>
);
