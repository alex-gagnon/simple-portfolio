/** Sections of the home page that also have their own path (/about, /projects, /experience). */
export const HOME_SECTION_IDS = ['about', 'projects', 'experience'] as const;

export const NAV_LINKS = [
    { label: 'About', href: '/about', sectionId: 'about' },
    { label: 'Projects', href: '/projects', sectionId: 'projects' },
    { label: 'Experience', href: '/experience', sectionId: 'experience' },
    { label: 'Web Design', href: '/web-design', sectionId: 'web-design' },
    { label: 'Contact', href: '/contact', sectionId: 'contact' },
];

export const SECTION_IDS = NAV_LINKS.map((n) => n.sectionId);

/** Nav item that represents a standalone page, if `pathname` is one. */
export const pageNavId = (pathname: string): string | null => {
    const path = pathname.replace(/\/$/, '');
    if (path === '/web-design') return 'web-design';
    if (path === '/contact') return 'contact';
    return null;
};
