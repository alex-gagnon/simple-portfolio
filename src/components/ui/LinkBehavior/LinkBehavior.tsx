import React, { forwardRef } from 'react';
import { Link as RouterLink, useInRouterContext } from 'react-router';

type LinkBehaviorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string };

/** Site paths go through the router (no full page reload); everything else stays a plain link. */
const isAppPath = (href?: string): href is string => !!href && href.startsWith('/') && !href.startsWith('//');

/**
 * Set as the default link component in the MUI theme, so any MUI Button, MenuItem, or Link
 * given an `href` navigates client-side when it points inside the site. External URLs,
 * mailto:, and same-page `#hash` links render as ordinary anchors.
 */
export const LinkBehavior = forwardRef<HTMLAnchorElement, LinkBehaviorProps>(function LinkBehavior(
    { href, children, ...props },
    ref,
) {
    const inRouter = useInRouterContext();
    if (inRouter && isAppPath(href)) {
        return (
            <RouterLink ref={ref} to={href} {...props}>
                {children}
            </RouterLink>
        );
    }
    return (
        <a ref={ref} href={href} {...props}>
            {children}
        </a>
    );
});
