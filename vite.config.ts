import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { HOME_SECTION_IDS } from './src/constants/nav.ts';

const SITE = 'https://alex-gagnon.com';

/**
 * Extra pages that get their own static HTML at build time.
 * Link-preview crawlers (LinkedIn, iMessage, Slack) don't run JavaScript, so each
 * page needs its own title/description/image baked into the HTML. Serving a real
 * file also lets GitHub Pages answer these URLs directly instead of via 404.html.
 */
const PAGES = [
    {
        path: 'web-design',
        title: 'Website Design for Small Businesses | Alex Gagnon',
        description:
            'Websites for small businesses on the New Hampshire Seacoast: design and build, domain and hosting, Google basics, and help after launch.',
        image: `${SITE}/og-web-design.jpg`,
        imageAlt: 'Alex Gagnon: websites for small businesses on the New Hampshire Seacoast',
    },
    {
        path: 'contact',
        title: 'Contact | Alex Gagnon',
        description:
            'Get in touch with Alex Gagnon about a role, a tooling or automation problem, or a website for your business.',
        image: `${SITE}/og-image.jpg`,
        imageAlt: 'Alex Gagnon: developer tooling, test platforms, and AI agents',
    },
];

/** Matches `<meta name|property="key" content="` (any whitespace, incl. newlines) and captures it, so `$1` keeps the prefix. */
const meta = (attr: 'name' | 'property', key: string) =>
    new RegExp(`(<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s+content=")[^"]*`);

const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function staticPageMeta(): Plugin {
    let outDir = 'build';
    let ssr = false;
    return {
        name: 'static-page-meta',
        apply: 'build',
        configResolved(config) {
            outDir = config.build.outDir;
            ssr = !!config.build.ssr;
        },
        async closeBundle() {
            // The server build (scripts/prerender.mjs) has no index.html; page markup is added after this step.
            if (ssr) return;
            const base = await readFile(join(outDir, 'index.html'), 'utf8');
            for (const page of PAGES) {
                const url = `${SITE}/${page.path}/`;
                const t = escapeHtml(page.title);
                const d = escapeHtml(page.description);
                const replacements: [RegExp, string][] = [
                    [/<title>[^<]*<\/title>/, `<title>${t}</title>`],
                    [meta('name', 'description'), `$1${d}`],
                    [/(<link\s+rel="canonical"\s+href=")[^"]*/, `$1${url}`],
                    [meta('property', 'og:url'), `$1${url}`],
                    [meta('property', 'og:title'), `$1${t}`],
                    [meta('property', 'og:description'), `$1${d}`],
                    [meta('property', 'og:image'), `$1${page.image}`],
                    [meta('property', 'og:image:alt'), `$1${escapeHtml(page.imageAlt)}`],
                    [meta('name', 'twitter:title'), `$1${t}`],
                    [meta('name', 'twitter:description'), `$1${d}`],
                    [meta('name', 'twitter:image'), `$1${page.image}`],
                ];
                let html = base;
                for (const [pattern, replacement] of replacements) {
                    if (!pattern.test(html)) throw new Error(`static-page-meta: ${pattern} not found in index.html`);
                    html = html.replace(pattern, replacement);
                }
                await mkdir(join(outDir, page.path), { recursive: true });
                await writeFile(join(outDir, page.path, 'index.html'), html);
            }
            // /about, /projects, /experience are the home page scrolled to a section: serve the same HTML
            // (its canonical link stays the home page) so direct visits load without the 404.html redirect.
            for (const id of HOME_SECTION_IDS) {
                await mkdir(join(outDir, id), { recursive: true });
                await writeFile(join(outDir, id, 'index.html'), base);
            }
        },
    };
}

/**
 * `vite preview` answers `/projects` with the root index.html; GitHub Pages serves `projects/index.html`
 * (via a redirect to `/projects/`). Serve the page's own file so the preview, and the e2e tests run
 * against it, get the same prerendered HTML as the live site.
 */
function previewDirectoryIndex(): Plugin {
    return {
        name: 'preview-directory-index',
        configurePreviewServer(server) {
            const outDir = server.config.build.outDir;
            server.middlewares.use((req, _res, next) => {
                const [path, query] = (req.url ?? '/').split(/\?(.*)/s, 2);
                const dir = path.replace(/\/+$/, '');
                if (dir && !/\.[a-z0-9]+$/i.test(dir) && existsSync(join(outDir, dir, 'index.html'))) {
                    req.url = `${dir}/index.html${query ? `?${query}` : ''}`;
                }
                next();
            });
        },
    };
}

export default defineConfig({
    plugins: [react(), staticPageMeta(), previewDirectoryIndex()],
    base: '/',
    build: {
        outDir: 'build',
        rolldownOptions: {
            output: {
                // Libraries change far less often than site code, so they get their own
                // long-cached chunks and a content edit only invalidates the small app chunk.
                codeSplitting: {
                    groups: [
                        {
                            name: 'react',
                            test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
                            priority: 2,
                        },
                        { name: 'mui', test: /node_modules[\\/](@mui|@emotion)[\\/]/, priority: 1 },
                    ],
                },
            },
        },
    },
});
