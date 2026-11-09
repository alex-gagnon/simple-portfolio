import React from 'react';
import { Box, Grid, SxProps, Typography } from '@mui/material';
import { Card } from '../../components';
import { Hero } from '../../components/sections/Hero/Hero';
import { Highlights } from '../../components/sections/Highlights/Highlights';
import { ExperienceTimeline } from '../../components/sections/ExperienceTimeline/ExperienceTimeline';
import { SkillsGrid } from '../../components/sections/SkillsGrid/SkillsGrid';
import { ContactForm } from '../../components/sections/ContactForm/ContactForm';
import { SectionHeading } from '../../components/ui/SectionHeading/SectionHeading';
import { SocialLinks } from '../../components/ui/SocialLinks/SocialLinks';
import { RevealSection } from '../../components';
import { PROJECTS } from '../../data/projects';
import { WEB_DESIGN_SITES } from '../../data/webDesign';

const panelSx: SxProps = {
    background: 'rgba(6, 18, 32, 0.45)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 3,
    p: { xs: 3, sm: 4, md: 5, lg: 6 },
    mb: { xs: 5, md: 7 },
};

export const Home = () => (
    <Box color='sleepyText.main' sx={{ display: 'flex', flexDirection: 'column', pb: 10 }}>

        <Hero />

        {/* About + Highlights */}
        <Box id="about" component="section" sx={panelSx}>
            <RevealSection>
                <Grid container spacing={{ xs: 4, lg: 8 }}>
                    <Grid item xs={12} lg={6}>
                        <SectionHeading>About Me</SectionHeading>
                        <Typography variant='body1'>
                            These days I'm deep in the intersection of AI tooling and developer productivity,
                            building MCP servers, RAG pipelines, and agents that turn hours of manual work into minutes.
                        </Typography>
                        <Typography variant='body1' sx={{ mt: 2.5 }}>
                            I've spent 8+ years helping engineering teams ship with more confidence and less friction,
                            from writing test frameworks from scratch at a startup to directing automation strategy
                            across a full QA organization.
                        </Typography>
                        <Typography variant='body1' sx={{ mt: 2.5 }}>
                            Outside of work I fly small planes. I've earned my Private Pilot's License (PPL) and am working toward my instrument
                            rating. I've also taken up bookbinding and blacksmithing - two crafts that scratch the same itch
                            as engineering, just with leather and steel instead of code.
                        </Typography>
                    </Grid>
                    <Grid item xs={12} lg={6}>
                        <Highlights />
                    </Grid>
                </Grid>
            </RevealSection>
        </Box>

        {/* Experience */}
        <Box component="section" sx={panelSx}>
            <ExperienceTimeline />
        </Box>

        {/* Personal Projects */}
        <Box id="projects" component="section" sx={panelSx}>
            <RevealSection>
                <SectionHeading>Personal Projects</SectionHeading>
            </RevealSection>
            <Grid container spacing={3}>
                {PROJECTS.map((project, i) => (
                    <Grid key={project.title} item xs={12} sm={6} lg={4} xl={3}>
                        <RevealSection delay={i * 80}>
                            <Card {...project} />
                        </RevealSection>
                    </Grid>
                ))}
            </Grid>
        </Box>

        {/* Skills */}
        <Box component="section" sx={panelSx}>
            <SkillsGrid />
        </Box>

        {/* Client Web Design & Development */}
        <Box id="web-design" component="section" sx={panelSx}>
            <RevealSection>
                <SectionHeading>Client Web Design & Development</SectionHeading>
                <Typography variant='body1' sx={{ mb: 4, maxWidth: 820 }}>
                    Websites I've designed and built for small-business clients, from service providers
                    to online shops. Each one is shaped around what the client needs their site to do,
                    from booking consults to selling products. If you need a site that looks good and
                    just works, let's talk.
                </Typography>
            </RevealSection>
            <Grid container spacing={3}>
                {WEB_DESIGN_SITES.map((site, i) => (
                    <Grid key={site.title} item xs={12} sm={6} lg={4} xl={3}>
                        <RevealSection delay={i * 80}>
                            <Card {...site} />
                        </RevealSection>
                    </Grid>
                ))}
            </Grid>
        </Box>

        {/* Contact */}
        <Box id="contact" component="section" sx={panelSx}>
            <RevealSection>
                <SectionHeading>Get In Touch</SectionHeading>
                <Grid container spacing={6} alignItems="flex-start">
                    <Grid item xs={12} lg={5}>
                        <Typography variant='body1' sx={{ mb: 4 }}>
                            Want to talk shop about automation, AI tooling, or QA strategy,
                            or need a website for your business? I'm always up for a good conversation.
                        </Typography>
                        <SocialLinks iconSize={26} gap={1.5} />
                    </Grid>
                    <Grid item xs={12} lg={7}>
                        <ContactForm />
                    </Grid>
                </Grid>
            </RevealSection>
        </Box>

    </Box>
);
