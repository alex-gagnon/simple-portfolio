import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { panelPadding, primaryButtonSx } from '../../../styles/shared';
import { colors, tealAlpha } from '../../../styles/tokens';

interface ContactCtaProps {
    heading: string;
    text: string;
    buttonLabel: string;
    href: string;
}

/** Closing call to action that sends visitors to the contact page. */
export const ContactCta = ({ heading, text, buttonLabel, href }: ContactCtaProps) => (
    <Box
        component="section"
        aria-labelledby="contact-cta-heading"
        sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 3,
            // Same padding as the section panels above, so the text lines up with theirs.
            p: panelPadding,
            // Always the last block on its page; the page shell sets the gap above the footer.
            mb: 0,
            borderRadius: 3,
            background: `linear-gradient(120deg, ${tealAlpha(0.14)}, rgba(6, 18, 32, 0.5))`,
            border: `1px solid ${tealAlpha(0.3)}`,
        }}
    >
        <Box>
            <Typography
                id="contact-cta-heading"
                variant="h2"
                // Same serif and weight as the section headings, one size step smaller.
                sx={{
                    fontSize: { xs: '1.6rem', md: '2rem', lg: '2.25rem' },
                    fontWeight: 700,
                    color: colors.gold,
                    mb: 1,
                }}
            >
                {heading}
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(232, 238, 244, 0.85)', maxWidth: '60ch' }}>
                {text}
            </Typography>
        </Box>
        <Button href={href} variant="contained" disableElevation sx={{ ...primaryButtonSx, flexShrink: 0 }}>
            {buttonLabel}
        </Button>
    </Box>
);
