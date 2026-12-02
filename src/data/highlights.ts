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
        detail: 'AI-assisted nightly monitoring, built by my team under my direction, that replaced hours of manual test-failure triage every day.',
    },
    {
        stat: '30+',
        unit: 'engineers',
        label: 'QE Marketplace Adoption',
        detail: 'Using the internal AI plugin marketplace I built from the ground up, with ~18 plugins and 6+ MCP servers for any skill level.',
    },
    {
        stat: '3×',
        unit: 'faster',
        label: 'AI Test Authoring',
        detail: 'QE Marketplace agents draft test cases and turn them into automated tests, with human review at each stage.',
    },
    {
        stat: '<24h',
        unit: 'to fix',
        label: 'CI Failure Turnaround',
        detail: 'Flake detection and failure-debugging tools my team built under my direction cut turnaround from 2–3 days to same-day.',
    },
];
