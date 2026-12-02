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
    /** Prefix for element ids; the title heading gets `${id}-title`. Must be unique on the page. */
    id: string;
    /** Small label above the title. */
    chip: string;
    title: string;
    tagline: string;
    problem: string;
    howItWorks: { label: string; text: string }[];
    results: { stat: string; label: string }[];
    /** Optional numbered walkthrough shown in the proof column, for projects without a screenshot. */
    flow?: { title: string; steps: string[] };
    /** Optional "Key decisions" list: choices that shaped the project and why. */
    decisions?: { label: string; text: string }[];
    next?: string;
    stack: string;
    /** Live app URL; omit when there isn't a public one (no link button is shown). */
    demo?: string;
    linkLabel?: string;
    image?: string;
}

export const FEATURED_PROJECT: FeaturedProjectData = {
    // Kept as "featured-project" so existing selectors (#featured-project-title) keep working.
    id: 'featured-project',
    chip: 'Featured project',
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
            text: "A FastAPI backend sends the matching passages to the Claude API and streams the answer to a Next.js front end over server-sent events. Every answer cites the FAR sections it draws on, shows the actual regulation text alongside it, and links to that regulation on the FAA's site.",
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
    next: 'Growing the evals I use for sanity checks into a larger set of real pilot questions with known correct FAR citations, so changes to retrieval or prompts can be measured instead of eyeballed.',
    stack: 'Next.js · TypeScript · FastAPI · Claude API · pgvector · Supabase · Docker · Playwright',
    demo: 'https://pilotregs.com',
    image: '/screenshots/pilot-regs.webp',
};

export const QE_MARKETPLACE: FeaturedProjectData = {
    id: 'qe-marketplace',
    chip: 'Built at work',
    title: 'QE Marketplace',
    tagline:
        'An internal AI plugin marketplace I built at Vestmark that packages skills, hooks, and agents so anyone can automate their workflow.',
    problem:
        'Writing test cases by hand was slow. AI agents could take on much of that work, but I wanted tooling that everyone on the team could use, regardless of technical ability.',
    howItWorks: [
        {
            label: 'Plugins',
            text: 'About 18 plugins and 6+ MCP servers package skills, hooks, and agents in one marketplace, so engineers can pick up the workflow they need.',
        },
        {
            label: 'Connectors',
            text: "The agents connect to the team's issue-tracking, test-management, and documentation tools.",
        },
        {
            label: 'Test authoring',
            text: 'Agents draft structured manual test steps, then turn them into automated tests.',
        },
    ],
    decisions: [
        {
            label: 'Setup is a plugin install',
            text: "Engineers start Claude and add the marketplace as a plugin, and in repos that already include it in their .claude configuration, it's already there. That keeps the barrier low for less technical teammates.",
        },
        {
            label: 'Human review is the quality gate',
            text: 'A person reviews the output at each stage before it moves on, so the agents speed up the work without having the final say.',
        },
        {
            label: 'Built solo, then opened up',
            text: 'I built the marketplace from the ground up myself, then opened it to my team, and they now contribute to it too.',
        },
    ],
    results: [
        { stat: '~45 → ~15 min', label: 'to write a test case' },
        { stat: '30+', label: 'engineers using it' },
    ],
    flow: {
        title: 'From ticket to automated test',
        steps: [
            "Agent pulls context from the team's tools",
            'Agent drafts structured manual test steps',
            'A person reviews the steps',
            'Agent turns them into an automated test',
            'A person reviews the test',
        ],
    },
    stack: 'MCP · Skills · Hooks · Agents · Human-in-the-loop',
};

/** Case studies shown above the project cards, in page order. */
export const FEATURED_PROJECTS: FeaturedProjectData[] = [FEATURED_PROJECT, QE_MARKETPLACE];

export const PROJECTS: Project[] = [
    {
        title: 'Personal AI Marketplace',
        description:
            'A personal sandbox for experimenting with Claude skills, hooks, and MCP integrations. The groundwork that led me to build an enterprise version from scratch at Vestmark.',
        demo: '',
        github: 'https://github.com/alex-gagnon/personal-marketplace',
        stack: 'Python · Claude API · Shell/Bash',
    },
];
