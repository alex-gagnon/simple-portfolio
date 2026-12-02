// @vitest-environment node
import { PRERENDER_PATHS, render } from './entry-server';

/** Text content of the markup, tags stripped, so assertions don't depend on how MUI nests elements. */
const textOf = (html: string) =>
    html
        .replace(/<!-- -->/g, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&#x27;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ');

describe('build-time render (entry-server)', () => {
    it('prerenders the home page, its section paths, and the standalone pages', () => {
        expect(PRERENDER_PATHS).toEqual(['/', '/about', '/projects', '/experience', '/web-design', '/contact']);
    });

    it('renders the home page with its hero heading, sections, and the site shell', async () => {
        const { html, styleTags } = await render('/');
        expect(textOf(html)).toContain("Hey there, I'm Alex Gagnon");
        for (const id of ['about', 'projects', 'experience']) expect(html).toContain(`id="${id}"`);
        expect(html).toContain('<header');
        expect(html).toContain('<main');
        expect(html).toContain('<footer');
        expect(textOf(html)).toContain('Skip to content');
        expect(styleTags).toMatch(/<style data-emotion="css [^"]+">/);
        expect(styleTags).toMatch(/<style data-emotion="css-global [^"]+">/);
    });

    it('waits for the on-demand pages instead of rendering an empty Suspense fallback', async () => {
        const webDesign = await render('/web-design');
        expect(textOf(webDesign.html)).toContain('Websites for small businesses');
        // In place inside <main>, not moved out and patched in by a script.
        expect(webDesign.html).toMatch(/<main[^>]*><!--\$--><div[^>]*>/);
        expect(webDesign.html).not.toContain('<template');
        expect(webDesign.html).not.toContain('Hey there');

        const contact = await render('/contact');
        expect(textOf(contact.html)).toContain('Get in touch');
        expect(contact.html).toContain('data-testid="contact-intro"');
        expect(contact.styleTags).toMatch(/<style data-emotion="css [^"]+">/);
    });

    it('renders the same home markup for a section path; the browser scrolls to the section after load', async () => {
        const { html } = await render('/projects');
        expect(textOf(html)).toContain("Hey there, I'm Alex Gagnon");
        expect(html).toContain('id="projects"');
    });

    it("only ships the CSS each page's markup uses", async () => {
        const home = await render('/');
        const contact = await render('/contact');
        expect(contact.styleTags.length).toBeLessThan(home.styleTags.length);
        // Every class the markup uses has its rule in the style tags.
        const shipped = new Set(
            // Outside production builds the ids carry a label (`1abc-MuiButton-root`); the hash is the part before it.
            [...contact.styleTags.matchAll(/data-emotion="css ([^"]+)"/g)].flatMap((m) =>
                m[1].split(' ').map((id) => id.split('-')[0]),
            ),
        );
        // css-0 is Emotion's class for an empty style, which has no rule.
        const used = new Set(contact.html.match(/\bcss-[a-z0-9]+\b/g));
        used.delete('css-0');
        for (const cls of used) {
            expect(shipped.has(cls.slice('css-'.length))).toBe(true);
        }
    });

    it('renders the hero photos with the same, screen-size-independent loading attributes', async () => {
        const { html } = await render('/');
        const heroImgs = html.match(/<img[^>]*alt="Alex Gagnon"[^>]*>/g)!;
        expect(heroImgs).toHaveLength(2);
        for (const img of heroImgs) {
            expect(img).toContain('loading="eager"');
            expect(img).toContain('fetchPriority="high"');
        }
    });
});
