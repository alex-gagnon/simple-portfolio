import React, { useSyncExternalStore } from 'react';
import { Box, Grid, Link, Typography } from '@mui/material';
import { CONTACT_TOPICS, ContactForm, type ContactTopic, SocialLinks } from '../../components';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { colors, mist } from '../../styles/tokens';

const PAGE_TITLE = 'Contact | Alex Gagnon';

/** Reads ?topic=website (case-insensitive) so links can pre-select what the message is about. */
const topicFromSearch = (search: string): ContactTopic | undefined => {
    const wanted = new URLSearchParams(search).get('topic')?.toLowerCase();
    return CONTACT_TOPICS.find((t) => t.value.toLowerCase() === wanted)?.value;
};

const noSubscription = () => () => {};
/**
 * The query string, read on render. The page is prerendered without one, so while hydrating React
 * uses '' (matching that markup) and then re-renders with the real query string.
 */
const useSearchString = () =>
    useSyncExternalStore(
        noSubscription,
        () => window.location.search,
        () => '',
    );

/** Default intro, plus one aimed at small-business owners who arrive from a website link (?topic=website). */
const INTROS = {
    default:
        "Whether it's a role on your team, a tooling or automation problem you want to talk through, or a website for your business, send me a note and I'll get back to you.",
    Website:
        "Running a small business and need a website, or want your current one to work harder? Tell me a bit about what you do and what the site should help with, and I'll reply personally within one business day.",
} as const;

export const Contact = () => {
    useDocumentTitle(PAGE_TITLE);
    // Read once: the intro reflects how the visitor arrived. Changing the topic toggle in the form
    // doesn't rewrite the copy above it while they're typing.
    const defaultTopic = topicFromSearch(useSearchString());
    const intro = defaultTopic === 'Website' ? INTROS.Website : INTROS.default;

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
                        data-testid="contact-intro"
                        sx={{ fontSize: { xs: '1.05rem', md: '1.15rem' }, color: mist(0.85), mb: 3, maxWidth: '52ch' }}
                    >
                        {intro}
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
                    {/* Keyed so the form picks up a topic that only becomes known after hydration. */}
                    <ContactForm key={defaultTopic ?? 'none'} defaultTopic={defaultTopic} />
                </Grid>
            </Grid>
        </Box>
    );
};
