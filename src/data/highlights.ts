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
        stat: '3×',
        unit: 'faster',
        label: 'AI Test Authoring',
        detail: 'QE Marketplace agents cut test-case writing from ~45 to ~15 minutes, used by 30+ engineers.',
    },
    {
        stat: '40%',
        unit: 'increase',
        label: 'Deployment Frequency',
        detail: 'Python test frameworks and CI pipelines that gave teams the confidence to ship more often.',
    },
    {
        stat: '<24h',
        unit: 'to fix',
        label: 'CI Failure Turnaround',
        detail: 'Flake detection and failure-debugging tools that cut turnaround from 2–3 days to same-day.',
    },
];
