/**
 * Build-time render of one page to HTML (see scripts/prerender.mjs). Not part of the browser bundle.
 */
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import { AppRoutes, PRERENDER_PATHS, preloadRoute } from './App';
import { createEmotionCache } from './emotionCache';

export { PRERENDER_PATHS };

export interface RenderResult {
    /** The page markup that goes inside `<div id="root">`. */
    html: string;
    /** `<style data-emotion>` tags with the CSS that markup uses (plus global styles). */
    styleTags: string;
}

const streamToString = async (stream: NodeJS.ReadableStream) => {
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : (chunk as Buffer));
    return Buffer.concat(chunks).toString('utf8');
};

export async function render(url: string): Promise<RenderResult> {
    // Same as the browser: on-demand pages are loaded before rendering, so both sides render the same tree.
    await preloadRoute(url);
    const cache = createEmotionCache();
    const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);

    // `prerender` waits for everything (including Suspense) to finish, unlike the streaming renderers.
    const { prelude } = await prerenderToNodeStream(
        <React.StrictMode>
            <CacheProvider value={cache}>
                <StaticRouter location={url}>
                    <AppRoutes />
                </StaticRouter>
            </CacheProvider>
        </React.StrictMode>,
        // React moves large Suspense boundaries (the on-demand pages) out of place and patches them in with an
        // inline script, for streaming. A static file has nothing to stream, so keep everything in place:
        // the page reads top to bottom and shows without JavaScript.
        { progressiveChunkSize: Number.POSITIVE_INFINITY },
    );
    const html = await streamToString(prelude);
    return { html, styleTags: constructStyleTagsFromChunks(extractCriticalToChunks(html)) };
}
