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
            '30+ engineers use the QE Marketplace, an internal AI plugin marketplace I built: ~18 plugins and 6+ MCP servers that package skills, hooks, and agents so anyone can automate their workflow, regardless of technical ability.',
            'Test-case authoring cut from ~45 to ~15 minutes. Its agents connect to issue tracking, test management, and documentation platforms, draft structured manual test steps, then turn them into automated tests, with human review at each stage.',
            'Nightly regression runtime halved, from 6 to 3 hours.',
            'CI failure turnaround from 2–3 days to same-day, through flake detection and failure-debugging tools I directed.',
            '~100 hours a month of manual triage saved by AI-assisted nightly monitoring I directed.',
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
        description: 'Built Python automation frameworks for point-of-sale and mobile products.',
        highlights: [
            'Production bugs cut by 10% with the new frameworks.',
            '1,000+ developer hours a year saved by CI/CD pipelines on Bamboo and Azure.',
            '500+ hours of manual analysis cut by an internal monitoring app.',
        ],
    },
    {
        title: 'Software QA Engineer',
        company: 'Firebrand Technologies',
        period: 'Jul 2019 – Mar 2020',
        description: 'Joined as a manual tester and taught myself C# and JMeter.',
        highlights: [
            "Built the team's first automation and performance testing frameworks, saving 1,200+ hours of manual effort a year.",
        ],
    },
    {
        title: 'Software QA Specialist',
        company: 'Transparent Language',
        period: 'Mar 2018 – Jun 2019',
        description: 'Manual and exploratory testing across UI and database services.',
        highlights: [
            'Built Python validation tests for blue/green MongoDB deployments that caught significant data loss during switchovers.',
        ],
    },
    {
        title: 'Team Leader / Corporal, M1A2 Armor Crewman',
        company: 'United States Army',
        period: 'Jul 2010 – Nov 2013',
        description:
            'Gunner and team leader on an M1A2 Abrams tank crew, responsible for a team of two and for keeping the tank maintained and mission-ready. Cross-trained to drive, load, and fire. Deployed to Iraq.',
        highlights: [
            'Highest score in my platoon in both tank gunnery and rifle qualification.',
            'Radio operator for the S3 (operations) section during the Iraq deployment.',
            "Built training programs for the platoon, led the platoon's morning physical training, and ran barracks inspections.",
            'Company armorer after completing the Army armorer course.',
            'Awarded the Army Commendation Medal and the Iraq Campaign Medal with campaign star.',
        ],
    },
];
