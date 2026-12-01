import React from 'react';
import { Box, Grid, Link, Typography } from '@mui/material';
import { CONTACT_TOPICS, ContactForm, type ContactTopic, SocialLinks } from '../../components';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { colors, mist } from '../../styles/tokens';

const PAGE_TITLE = 'Contact | Alex Gagnon';

/** Reads ?topic=website (case-insensitive) so links can pre-select what the message is about. */
const topicFromUrl = (): ContactTopic | undefined => {
    if (typeof window === 'undefined') return undefined;
    const wanted = new URLSearchParams(window.location.search).get('topic')?.toLowerCase();
    return CONTACT_TOPICS.find((t) => t.value.toLowerCase() === wanted)?.value;
};

export const Contact = () => {
    useDocumentTitle(PAGE_TITLE);

    return (
        <Box color="text.primary" sx={{ pt: { xs: 10, md: 14 }, pb: 10 }}>
            <Grid container spacing={{ xs: 5, lg: 8 }} sx={{ alignItems: 'flex-start' }}>
                <Grid size={{ xs: 12, lg: 5 }}>
                    <Typography
                        variant="h1"
                        sx={{ fontSize: { xs: '2.4rem', sm: '3rem', md: '3.6rem' }, mb: 3, color: colors.text }}
                    >
                        Get in{' '}
                        <Box component="span" sx={{ color: colors.gold }}>
                            touch
                        </Box>
                        .
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: '1.05rem', md: '1.15rem' }, color: mist(0.85), mb: 3, maxWidth: '52ch' }}
                    >
                        Whether it's a role on your team, a tooling or automation problem you want to talk through, or a
                        website for your business, send me a note and I'll get back to you.
                    </Typography>
                    <Typography variant="body2" sx={{ color: mist(0.7), mb: 1 }}>
                        Prefer email?{' '}
                        <Link href="mailto:admin@alex-gagnon.com" sx={{ color: colors.teal }}>
                            admin@alex-gagnon.com
                        </Link>
                    </Typography>
                    <Typography variant="body2" sx={{ color: mist(0.7), mb: 3 }}>
                        Based on the New Hampshire Seacoast.
                    </Typography>
                    <SocialLinks iconSize={26} gap={1.5} />
                </Grid>
                <Grid size={{ xs: 12, lg: 7 }}>
                    <ContactForm defaultTopic={topicFromUrl()} />
                </Grid>
            </Grid>
        </Box>
    );
};
