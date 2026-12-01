/** A project or client site shown as a card. */
export interface Project {
    title: string;
    description: string;
    /** Live site or demo URL; empty when there isn't one. */
    demo: string;
    /** Source repo URL; empty when the code isn't public. */
    github: string;
    /** Tags shown as chips, separated by " · ". */
    stack: string;
    inProgress?: boolean;
    /** Label for the demo button; defaults to "Demo". */
    linkLabel?: string;
    /** Screenshot shown at the top of the card (path under /public). */
    image?: string;
}

export interface FeaturedProjectData {
    title: string;
    tagline: string;
    problem: string;
    howItWorks: { label: string; text: string }[];
    results: { stat: string; label: string }[];
    next?: string;
    stack: string;
    demo: string;
    linkLabel?: string;
    image?: string;
}

export const FEATURED_PROJECT: FeaturedProjectData = {
    title: 'Pilot Regs',
    tagline: 'Plain-language answers to FAA regulation questions, with citations to the exact FAR section.',
    problem:
        'FAA regulations are dense, and the answer to a single question is often spread across several sections. Pilots in training look things up by hand, and one answer can take 20 minutes to track down. I built this as a licensed pilot who kept running into the problem myself.',
    howItWorks: [
        {
            label: 'Ingestion',
            text: 'A custom pipeline pulls the regulations from eCFR, embeds them, and stores them in pgvector on Supabase. It re-indexes when amendments are published, so answers track the current rules.',
        },
        {
            label: 'Retrieval',
            text: 'Search is scoped by certificate level, from student to ATP, using metadata filters, so a student pilot gets the rules that apply to them instead of rules written for airline pilots.',
        },
        {
            label: 'Answers',
            text: 'A FastAPI backend sends the matching passages to the Claude API and streams the answer to a Next.js front end over server-sent events. Every answer cites the FAR sections it draws on and links to the official text.',
        },
        {
            label: 'Testing',
            text: 'An end-to-end Playwright suite exercises the app in a real browser.',
        },
    ],
    results: [
        { stat: '20 min → 30 sec', label: 'to find a regulation answer' },
        { stat: 'Live', label: 'in early access, with Parts 61 and 91 free to try' },
    ],
    next: 'An evaluation set of real pilot questions with known correct FAR citations, scored on every change to retrieval or prompts, so improvements are measured instead of eyeballed.',
    stack: 'Next.js · TypeScript · FastAPI · Claude API · pgvector · Supabase · Docker · Playwright',
    demo: 'https://pilotregs.com',
    image: '/screenshots/pilot-regs.webp',
};

export const PROJECTS: Project[] = [
    {
        title: 'Personal AI Marketplace',
        description:
            'A personal sandbox for experimenting with Claude skills, hooks, and MCP integrations. The groundwork that led me to build an enterprise version from scratch at Vestmark.',
        demo: '',
        github: 'https://github.com/alex-gagnon/personal-marketplace',
        stack: 'Python · Claude API · Shell/Bash',
    },
    {
        title: 'Weather MCP Server',
        description:
            'An MCP server exposing real-time weather data as a tool for Claude and other AI agents. A practical exploration of agentic tool design and the MCP spec.',
        demo: '',
        github: 'https://github.com/alex-gagnon/weather-mcp',
        stack: 'Python · MCP · Anthropic API',
    },
    {
        title: 'This Portfolio',
        description:
            'Built with React, TypeScript, and Material-UI. Deployed to a custom domain via GitHub Actions CI/CD.',
        demo: 'https://alex-gagnon.com',
        github: 'https://github.com/alex-gagnon/simple-portfolio',
        stack: 'React · TypeScript · Material-UI · Vite · Vitest · Playwright · GitHub Actions',
    },
];
