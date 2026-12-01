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
        linkLabel: 'Visit Site',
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
        linkLabel: 'Visit Site',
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
        linkLabel: 'Visit Site',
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
        title: 'Domain and hosting, handled',
        description:
            "I'll register or connect your domain and set up hosting, so you don't have to sort out the technical side.",
    },
    {
        title: 'Easy to find on Google',
        description: 'Search basics and your Google Business Profile, so local customers can find you.',
    },
    {
        title: 'Help after launch',
        description:
            "I'll show you how to make simple updates yourself, and I'm around for changes and support once the site is live.",
    },
];
