import type { Project } from './projects';

export interface ClientSite extends Project {
    /** Plain-language highlights shown to prospective clients instead of the tech stack. */
    features: string;
}

export const WEB_DESIGN_SITES: ClientSite[] = [
    {
        title: 'Janet Moriarty, NH Justice of the Peace',
        description:
            'Designed and built for a New Hampshire Justice of the Peace who officiates weddings, elopements, and vow renewals across the state. The single-page site introduces her and her personalized approach to ceremonies, lays out services, service area, and fees, and showcases a gallery of real weddings, with click-to-call and a map that make it easy for couples to get in touch.',
        demo: 'https://janetmoriartyjp.com/',
        github: '',
        stack: 'WordPress · Elementor · Custom Design · Responsive',
        linkLabel: "Visit Janet's site",
        image: '/screenshots/janet-moriarty-jp.webp',
        features: 'Click-to-call · Photo gallery · Service-area map · Mobile-friendly',
    },
    {
        title: 'Portside Behavior Consulting',
        description:
            'Designed and built for a certified dog trainer and behavior consultant who specializes in force-free training. The site introduces his approach and credentials, lays out services and fees, and steers visitors toward booking a free consult, backed by a paginated blog and client testimonials.',
        demo: 'https://portsidebehaviorconsulting.com/',
        github: '',
        stack: 'WordPress · Custom Design · Blog · Responsive',
        linkLabel: "Visit Portside's site",
        image: '/screenshots/portside-behavior-consulting.webp',
        features: 'Free-consult booking · Blog · Client testimonials · Mobile-friendly',
    },
    {
        title: 'Glitter Crypt',
        description:
            "Designed and built for a maker of handmade glitter masks, bat wings, and hats. The storefront includes product collections, catalog search, cart and checkout, and an email signup for new launches, all wrapped in a gothic-glam look that matches the client's products.",
        demo: 'https://glitter-crypt.com',
        github: '',
        stack: 'Shopify · E-commerce · Custom Design · Responsive',
        linkLabel: "Visit Glitter Crypt's site",
        image: '/screenshots/glitter-crypt.webp',
        features: 'Online store · Product search · Email signup · Mobile-friendly',
    },
];

export const WEB_DESIGN_SERVICES: { title: string; description: string }[] = [
    {
        title: 'Design and build',
        description:
            'A site designed around what your business needs it to do, built on WordPress, Shopify, or custom code, and made to look great on phones.',
    },
    {
        title: 'Domain and hosting, set up',
        description:
            "I'll register or connect your domain and set up hosting, so you don't have to sort out the technical side. Your domain and your site stay yours.",
    },
    {
        title: 'Easy to find on Google',
        description: 'Search basics and your Google Business Profile, so local customers can find you.',
    },
    {
        title: 'Help after launch',
        description: "I'll show you how to make simple updates yourself, and I stick around for support after launch.",
    },
];

/** "Who you'll be working with" on /web-design, one paragraph per entry. */
export const WEB_DESIGN_ABOUT: string[] = [
    "I'm Alex, and I live on the New Hampshire Seacoast. I started building websites for myself, then for friends who were starting their own businesses and needed a site, or needed the one they had fixed.",
    "My day job is leading a software engineering team. This is the side of my work where I get to help people show off what they do. Either way, I care about doing it well and making sure you're happy with the result.",
];

/** "What you can count on": commitments to every web design client. */
export const WEB_DESIGN_COMMITMENTS: string[] = [
    'You work with me directly, start to finish.',
    "I reply within one business day, and if I'm ever away, you'll know ahead of time.",
    "I explain things in plain English, and I'm happy to explain again.",
    'Your domain and your site are yours.',
    'After launch, I stick around for 30 days of support. After that, I can keep things running with an annual maintenance package or hourly help when you need it.',
];

/** "Where are you starting from?": the kinds of projects clients come with. */
export const WEB_DESIGN_STARTING_POINTS = {
    intro: "Every project starts somewhere different, so I don't force one process on everyone. Maybe you need:",
    options: [
        { key: 'new', text: 'A brand-new site, with or without hosting' },
        { key: 'refresh', text: "A refresh for a site that's gotten outdated" },
        { key: 'fixes', text: 'Changes or fixes to a site you already have' },
        { key: 'design', text: 'Design work only' },
    ],
    outro: "Wherever you're starting, the first step is the same: a quick conversation about what you have and what you want the site to do. Then I'll tell you how I'd approach it.",
} as const;
