export interface StatCard {
    stat: string;
    unit: string;
    label: string;
    detail: string;
}

export const HIGHLIGHTS: StatCard[] = [
    {
        stat: '~100',
        unit: 'hrs/month',
        label: 'Saved by AI Triage',
        detail: 'AI-assisted nightly monitoring that replaced hours of manual test-failure triage every day.',
    },
    {
        stat: '30+',
        unit: 'engineers',
        label: 'QE Marketplace Adoption',
        detail: 'Using the internal AI plugin marketplace I built, with ~18 plugins and 6+ MCP servers for any skill level.',
    },
    {
        stat: '3×',
        unit: 'faster',
        label: 'AI Test Authoring',
        detail: 'QE Marketplace agents cut test-case writing from ~45 to ~15 minutes, with human review at each stage.',
    },
    {
        stat: '<24h',
        unit: 'to fix',
        label: 'CI Failure Turnaround',
        detail: 'Flake detection and failure-debugging tools that cut turnaround from 2–3 days to same-day.',
    },
];
