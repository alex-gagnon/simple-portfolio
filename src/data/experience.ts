export interface Job {
    title: string;
    company: string;
    period: string;
    /** Short summary of the role. */
    description: string;
    /** Key results, metric first, shown as a bulleted list under the summary. */
    highlights?: string[];
}

export const EXPERIENCE: Job[] = [
    {
        title: 'Manager, QA Automation',
        company: 'Vestmark',
        period: 'Feb 2024 – Present',
        description:
            'Manage a team of 12 engineers that owns the shared test platform and CI pipelines for about a dozen product squads, and set automation strategy and roadmap with engineering leadership.',
        highlights: [
            'Built the QE Marketplace, an internal AI plugin marketplace, from the ground up, and my team now contributes to it. Its ~18 plugins and 6+ MCP servers package skills, hooks, and agents so anyone can automate their workflow, regardless of technical ability.',
            'Test-case authoring cut from ~45 to ~15 minutes. Its agents connect to issue tracking, test management, and documentation platforms, draft structured manual test steps, then turn them into automated tests, with human review at each stage.',
            'Nightly regression runtime halved, from 6 to 3 hours.',
            'CI failure turnaround from 2–3 days to same-day, through flake detection and failure-debugging tools my team built under my direction.',
            '~100 hours a month of manual triage saved by AI-assisted nightly monitoring my team built under my direction.',
        ],
    },
    {
        title: 'Team Lead, QA Automation',
        company: 'Vestmark',
        period: 'Feb 2023 – Feb 2024',
        description:
            'Led a team of three engineers and two contractors through a period of significant growth, while also acting as Scrum Master.',
        highlights: [
            'Automation coverage up 70% across three products, with limited resources.',
            'Led the build-out of the automation suite for a new product.',
            '200+ item backlog reduced by onboarding and training contractors.',
            'Set process standards, review workflows, and automation guidelines adopted across the team, and built mentoring practices and career paths.',
            'Aligned automation work across multiple engineering groups with business goals.',
        ],
    },
    {
        title: 'Senior QA Automation Engineer',
        company: 'Vestmark',
        period: 'Jun 2021 – Feb 2023',
        description:
            'Architected scalable Python automation frameworks and brought automation directly into deployment workflows with DevOps.',
        highlights: [
            'Deployment frequency up 40% with integrated CI/CD pipelines (Jenkins, Docker, Gradle).',
            'Real-time trend analysis from a Grafana and InfluxDB monitoring and reporting system.',
            'Centralized quality standards with SonarQube, and modular tooling that cut maintenance overhead.',
        ],
    },
    {
        title: 'Test Automation Software Engineer',
        company: 'Escher Group',
        period: 'Mar 2020 – May 2021',
        description:
            'Built UI test automation for point-of-sale systems with Python and Gauge, working in Azure environments.',
        highlights: [
            'Built the first mobile test automation, using Appium.',
            'Production bugs cut by 10% with the new frameworks.',
            '1,000+ developer hours a year saved by CI/CD pipelines on Bamboo and Azure.',
            '500+ hours of manual analysis cut by an internal monitoring app.',
        ],
    },
    {
        title: 'Software QA Engineer',
        company: 'Firebrand Technologies',
        period: 'Jul 2019 – Mar 2020',
        description:
            "Joined as a manual QA tester and built the team's test automation and performance testing from scratch.",
        highlights: [
            'Taught myself C# to write the automated test suite, saving 1,200+ hours of manual effort a year.',
            'Made the case for a coded framework over a no-code tool that would have needed extensive custom work, and presented the results to my team and engineering.',
            'Taught myself JMeter and added load testing that put real numbers on the app’s worst performance problems, which got the attention of upper management.',
        ],
    },
    {
        title: 'Software QA Specialist',
        company: 'Transparent Language',
        period: 'Mar 2018 – Jun 2019',
        description:
            'Joined as a manual QA tester on a language-learning app, and was promoted to database-level testing with SQL and Python scripting.',
        highlights: [
            'Wrote my first working program: a Python scan of blue/green MongoDB database swaps, which caught significant data loss during switchovers.',
            'Built a simple UI for testing backend APIs.',
            'Traced and tested messages flowing through RabbitMQ.',
        ],
    },
    {
        title: 'Team Leader / Corporal, M1A2 Armor Crewman',
        company: 'United States Army',
        period: 'Jul 2010 – Nov 2013',
        description:
            'Led a two-person team operating and maintaining a multi-million-dollar M1A2 Abrams tank, including a combat deployment to Iraq.',
        highlights: [
            'Top performer in my platoon, with the highest scores in both tank gunnery and rifle qualification.',
            'Created training programs shared across the platoon and led daily physical training.',
        ],
    },
];
