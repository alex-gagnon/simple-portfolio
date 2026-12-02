import React from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import {
    Card,
    ContactCta,
    ExperienceTimeline,
    FeaturedProject,
    Hero,
    Highlights,
    RevealSection,
    SectionHeading,
    SkillsGrid,
} from '../../components';
import { HydrationIsland } from '../../components/ui/HydrationIsland/HydrationIsland';
import { FEATURED_PROJECTS, PROJECTS } from '../../data/projects';
import { WEB_DESIGN_SITES } from '../../data/webDesign';
import { panelSx } from '../../styles/shared';
import { colors, tealAlpha } from '../../styles/tokens';

/** Keeps paragraphs to a comfortable reading width. */
const proseSx = { maxWidth: '70ch' } as const;

/** Up to three project cards per row on medium screens and up; fewer cards share the row. */
const projectColumns = 12 / Math.min(Math.max(PROJECTS.length, 1), 3);

export const Home = () => (
    <Box color="text.primary" sx={{ display: 'flex', flexDirection: 'column' }}>
        <Hero />

        {/* Everything below the hero hydrates after it, one island per section (see HydrationIsland),
            so the first hydration task stays short. The prerendered HTML shows them meanwhile. */}

        {/* About + Skills, then Highlights */}
        <HydrationIsland>
            <Box id="about" component="section" sx={panelSx}>
                <RevealSection>
                    <Grid container spacing={{ xs: 4, lg: 8 }}>
                        <Grid size={{ xs: 12, lg: 5 }}>
                            <SectionHeading>About Me</SectionHeading>
                            <Typography variant="body1" sx={proseSx}>
                                I work where AI tooling meets developer productivity, building MCP servers, RAG
                                pipelines, and agents that take repetitive work off engineers' plates. For 8+ years I've
                                helped engineering teams ship with more confidence and less friction, from writing test
                                frameworks from scratch at a startup to directing automation strategy across a full QA
                                organization.
                            </Typography>
                            <Typography variant="body1" sx={{ ...proseSx, mt: 2.5 }}>
                                Outside of work I fly small planes: I hold my Private Pilot's License (PPL) and am
                                working toward my instrument rating. I've also taken up bookbinding and blacksmithing,
                                which scratch the same itch as engineering, just with leather and steel instead of code.
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, lg: 7 }}>
                            <SkillsGrid />
                        </Grid>
                    </Grid>
                </RevealSection>
                <Box sx={{ mt: { xs: 5, md: 6 }, pt: { xs: 4, md: 5 }, borderTop: `1px solid ${tealAlpha(0.2)}` }}>
                    <Highlights />
                </Box>
            </Box>
        </HydrationIsland>

        {/* Projects: featured case studies, then smaller personal projects */}
        <HydrationIsland>
            <Box id="projects" component="section" sx={panelSx}>
                <RevealSection>
                    <SectionHeading>Projects</SectionHeading>
                </RevealSection>
                {FEATURED_PROJECTS.map((project) => (
                    <RevealSection key={project.id} sx={{ mb: 3 }}>
                        <FeaturedProject {...project} />
                    </RevealSection>
                ))}
                <Grid container spacing={3}>
                    {PROJECTS.map((project, i) => (
                        <Grid key={project.title} size={{ xs: 12, md: projectColumns }}>
                            <RevealSection delay={i * 80} sx={{ height: '100%' }}>
                                <Card {...project} />
                            </RevealSection>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </HydrationIsland>

        {/* Experience */}
        <HydrationIsland>
            <Box component="section" sx={panelSx}>
                <ExperienceTimeline />
            </Box>
        </HydrationIsland>

        {/* Web design teaser (full portfolio lives on /web-design) */}
        <HydrationIsland>
            <Box id="web-design" component="section" sx={panelSx}>
                <RevealSection
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gridTemplateAreas: { xs: '"text" "thumbs" "action"', md: '"text thumbs" "action thumbs"' },
                        columnGap: 5,
                        rowGap: 3,
                        alignItems: 'center',
                    }}
                >
                    <Box sx={{ gridArea: 'text' }}>
                        <SectionHeading>Web Design</SectionHeading>
                        <Typography variant="body1" sx={proseSx}>
                            I also design and build websites for small businesses, from wedding officiants and dog
                            trainers to online shops.
                        </Typography>
                    </Box>
                    <Box sx={{ gridArea: 'action', alignSelf: 'start' }}>
                        <Button
                            href="/web-design"
                            variant="outlined"
                            sx={{
                                color: colors.teal,
                                borderColor: tealAlpha(0.6),
                                fontWeight: 600,
                                '&:hover': { borderColor: colors.teal, backgroundColor: tealAlpha(0.1) },
                            }}
                        >
                            Services and how to work with me →
                        </Button>
                    </Box>
                    <Box
                        component="a"
                        href="/web-design#work"
                        aria-label="See client websites"
                        sx={{
                            gridArea: 'thumbs',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: { xs: 1.5, md: 2 },
                        }}
                    >
                        {WEB_DESIGN_SITES.filter((site) => site.image).map((site) => (
                            <Box
                                key={site.title}
                                component="img"
                                src={site.image}
                                alt={`Screenshot of ${site.title}`}
                                loading="lazy"
                                sx={{
                                    display: 'block',
                                    width: '100%',
                                    aspectRatio: '4 / 3',
                                    objectFit: 'cover',
                                    objectPosition: 'top',
                                    borderRadius: 1.5,
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    opacity: 0.9,
                                }}
                            />
                        ))}
                    </Box>
                </RevealSection>
            </Box>
        </HydrationIsland>

        <HydrationIsland>
            <ContactCta
                heading="Let's talk"
                text="Hiring, a tooling or automation problem you want a second opinion on, or just want to talk shop about AI and developer productivity? I'm always up for a good conversation."
                buttonLabel="Get in touch"
                href="/contact"
            />
        </HydrationIsland>
    </Box>
);
