import { LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRevalidator } from 'react-router';

import { Button } from '~/components/ui/button';

/** Seconds between attempts. Each attempt can itself wait for the API to answer while it wakes. */
const RETRY_SECONDS = 5;
/** Waking normally takes under a minute. After this many attempts (several minutes), stop and say so. */
const MAX_ATTEMPTS = 12;

/**
 * Asks the sleeping API to wake up, from the visitor's browser. Render's free plan only wakes a service for
 * requests from outside Render; the web server's own requests get an instant 502 and leave it asleep. The
 * answer doesn't matter (and can't be read cross-origin): reaching the host is what starts the API.
 */
function wakeApi(url: string) {
    fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
}

/**
 * Shown when the API can't be reached: on a free host it sleeps when nobody visits, and the first visit
 * wakes it (through `wakeUrl`, where the host needs that); elsewhere it's being deployed or is down for a
 * moment. Tries the page again by itself, and shows the page as soon as the API answers.
 */
export function StartingUp({ wakeUrl }: { wakeUrl?: string }) {
    const { revalidate, state } = useRevalidator();
    const [attempts, setAttempts] = useState(0);
    const givenUp = attempts >= MAX_ATTEMPTS;

    useEffect(() => {
        if (givenUp || state !== 'idle') return;
        // Each attempt also wakes the API, in case an earlier request didn't get through.
        if (wakeUrl) wakeApi(wakeUrl);
        const timer = setTimeout(() => {
            setAttempts((count) => count + 1);
            void revalidate();
        }, RETRY_SECONDS * 1000);
        return () => clearTimeout(timer);
    }, [attempts, givenUp, revalidate, state, wakeUrl]);

    return (
        <main className='mx-auto flex w-full max-w-[84rem] flex-1 flex-col items-start gap-4 px-4 py-16 md:px-6'>
            {givenUp ? (
                <>
                    <h1 className='text-[2.25rem] leading-tight font-bold tracking-[-0.03em]'>
                        This is taking longer than usual
                    </h1>
                    <p className='text-muted-foreground'>
                        The site still isn&apos;t answering. It may be down for a moment. Try again in a few minutes.
                    </p>
                    <Button
                        variant='outline'
                        onClick={() => {
                            setAttempts(0);
                            void revalidate();
                        }}
                    >
                        Try again
                    </Button>
                </>
            ) : (
                <>
                    <h1 className='flex items-center gap-3 text-[2.25rem] leading-tight font-bold tracking-[-0.03em]'>
                        <LoaderCircle className='size-7 animate-spin text-muted-foreground' aria-hidden />
                        The site is starting up
                    </h1>
                    <p className='max-w-prose text-muted-foreground'>
                        This usually takes under a minute. The page will load by itself as soon as it&apos;s ready.
                    </p>
                </>
            )}
        </main>
    );
}
