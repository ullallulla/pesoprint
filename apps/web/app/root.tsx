import { ClerkProvider } from '@clerk/react-router';
import { clerkMiddleware, rootAuthLoader } from '@clerk/react-router/server';
import {
    isRouteErrorResponse,
    Link,
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    useMatches,
    useNavigation,
    useRouteLoaderData,
} from 'react-router';

import { Analytics } from '~/components/analytics';
import { CartLink } from '~/components/cart-link';
import { HeaderAuth } from '~/components/header-auth';
import { SiteFooter } from '~/components/site-footer';
import { SiteHeader } from '~/components/site-header';
import { StartingUp } from '~/components/starting-up';
import { THEME_INIT_SCRIPT } from '~/components/theme-toggle';
import { Button } from '~/components/ui/button';
import { getEnv } from '~/env.server';
import { isApiUnavailable } from '~/lib/api-unavailable';
import { cartCount, readCart } from '~/lib/cart.server';
import { readConsent } from '~/lib/consent';
import { SENTRY_CONFIG_META } from '~/lib/sentry';
import { browserSentryConfig } from '~/lib/sentry.server';

import type { Route } from './+types/root';
import './app.css';

// Clerk reads the session cookie on every request; rootAuthLoader passes the auth state to the browser.
export const middleware: Route.MiddlewareFunction[] = [clerkMiddleware()];
export const loader = (args: Route.LoaderArgs) =>
    rootAuthLoader(args, async ({ request }) => {
        const { POSTHOG_KEY, POSTHOG_HOST } = getEnv();
        return {
            analytics: POSTHOG_KEY ? { key: POSTHOG_KEY, host: POSTHOG_HOST } : null,
            consent: readConsent(request.headers.get('cookie')),
            sentry: browserSentryConfig(),
            cartCount: cartCount(await readCart(request)),
        };
    });

export function Layout({ children }: { children: React.ReactNode }) {
    // Missing when the root loader failed; the page then doesn't report errors from the browser.
    const sentry = useRouteLoaderData<typeof loader>('root')?.sentry;
    return (
        <html lang='en' suppressHydrationWarning>
            <head>
                <meta charSet='utf-8' />
                <meta name='viewport' content='width=device-width, initial-scale=1' />
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
                {sentry && <meta name={SENTRY_CONFIG_META} content={JSON.stringify(sentry)} />}
                <Meta />
                <Links />
            </head>
            <body className='flex min-h-screen flex-col'>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export default function App({ loaderData }: Route.ComponentProps) {
    const cartCount = useCartCount(loaderData.cartCount);

    return (
        <ClerkProvider loaderData={loaderData}>
            <Analytics config={loaderData.analytics} initialConsent={loaderData.consent}>
                <NavigationProgress />
                <SiteHeader>
                    <CartLink count={cartCount} />
                    <HeaderAuth />
                </SiteHeader>
                <div className='flex flex-1 flex-col'>
                    <Outlet />
                </div>
                <SiteFooter />
            </Analytics>
        </ClerkProvider>
    );
}

/**
 * The header's cart count. A page that changes the cart while loading (the cart page drops what's no longer
 * for sale, a paid order empties it) returns its own `cartCount`, since this root loader read the cookie
 * before that change. The deepest page that returns one wins.
 */
function useCartCount(fromCookie: number): number {
    const counts = useMatches().map((match) => {
        const data: unknown = match.loaderData;
        return data && typeof data === 'object' && 'cartCount' in data && typeof data.cartCount === 'number'
            ? data.cartCount
            : undefined;
    });
    return counts.filter((count) => count !== undefined).at(-1) ?? fromCookie;
}

/** A thin bar at the top of the page while the next page loads. */
function NavigationProgress() {
    const navigation = useNavigation();
    if (navigation.state === 'idle') return null;
    return (
        <div className='fixed inset-x-0 top-0 z-[60] h-0.5 overflow-hidden bg-primary/20' aria-hidden>
            <div className='nav-progress h-full w-1/3 bg-primary' />
        </div>
    );
}

// Renders outside <ClerkProvider> (the root loader may have failed), so the header has no sign-in here.
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
    if (isApiUnavailable(error)) {
        return (
            <>
                <SiteHeader />
                <StartingUp wakeUrl={error.data.wakeUrl} />
                <SiteFooter />
            </>
        );
    }

    let title = 'Something went wrong';
    let details = 'An unexpected error occurred. Please try again.';
    let stack: string | undefined;

    if (isRouteErrorResponse(error)) {
        if (error.status === 404) {
            title = 'Page not found';
            details = "The page you're looking for doesn't exist or may have moved.";
        } else {
            title = `Error ${error.status}`;
            details = error.statusText || details;
        }
    } else if (import.meta.env.DEV && error instanceof Error) {
        details = error.message;
        stack = error.stack;
    }

    return (
        <>
            <SiteHeader />
            <main className='mx-auto flex w-full max-w-6xl flex-1 flex-col items-start gap-5 px-4 py-16 sm:px-6'>
                <h1 className='text-3xl font-bold tracking-tight md:text-4xl'>{title}</h1>
                <p className='max-w-prose text-muted-foreground'>{details}</p>
                <div className='flex flex-wrap gap-3'>
                    <Button asChild>
                        <Link to='/'>Back to home</Link>
                    </Button>
                    <Button asChild variant='outline'>
                        <Link to='/models'>Browse models</Link>
                    </Button>
                </div>
                {stack && (
                    <pre className='mt-2 w-full overflow-x-auto rounded-lg border bg-surface-subtle p-4 font-mono text-xs'>
                        <code>{stack}</code>
                    </pre>
                )}
            </main>
            <SiteFooter />
        </>
    );
}
