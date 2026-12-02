// Writes each page's rendered markup and critical CSS into its built HTML file, so the page paints
// before any JavaScript runs; the browser bundle then hydrates it (src/index.tsx).
//
// Runs after `vite build` (see the "build" script in package.json):
// 1. builds src/entry-server.tsx for Node into a temporary folder,
// 2. renders every path in PRERENDER_PATHS,
// 3. injects the markup into build/<path>/index.html (keeping the page meta the static-page-meta plugin wrote),
// 4. deletes the temporary server build, so build/ only holds the deployable site.
// Plain Node and Vite APIs only, so it runs the same on Windows and Linux.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const outDir = join(root, 'build');
// Inside the project so the server bundle resolves its dependencies from node_modules.
const ssrDir = join(root, 'node_modules', '.cache', 'prerender-ssr');

const ROOT_DIV = '<div id="root"></div>';

/** `/` -> build/index.html, `/contact` -> build/contact/index.html */
const htmlFileFor = (path) => join(outDir, ...path.split('/').filter(Boolean), 'index.html');

async function main() {
    await build({
        root,
        logLevel: 'warn',
        build: {
            ssr: 'src/entry-server.tsx',
            outDir: ssrDir,
            emptyOutDir: true,
            copyPublicDir: false,
            rolldownOptions: { output: { entryFileNames: 'entry-server.mjs' } },
        },
    });

    try {
        const { render, PRERENDER_PATHS } = await import(pathToFileURL(join(ssrDir, 'entry-server.mjs')).href);
        for (const path of PRERENDER_PATHS) {
            const file = htmlFileFor(path);
            const template = await readFile(file, 'utf8');
            if (!template.includes(ROOT_DIV)) throw new Error(`prerender: ${ROOT_DIV} not found in ${file}`);
            if (!template.includes('</head>')) throw new Error(`prerender: </head> not found in ${file}`);
            const { html, styleTags } = await render(path);
            // Functions as replacements, so `$` in the markup is never read as a replacement pattern.
            const out = template
                .replace('</head>', () => `${styleTags}\n    </head>`)
                .replace(ROOT_DIV, () => `<div id="root" data-prerendered-path="${path}">${html}</div>`);
            await writeFile(file, out);
            process.stdout.write(`prerendered ${path.padEnd(12)} ${(html.length / 1024).toFixed(1)} kB markup\n`);
        }
    } finally {
        await rm(ssrDir, { recursive: true, force: true });
    }
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
