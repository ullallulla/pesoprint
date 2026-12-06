import { Moon, Sun } from 'lucide-react';
import { useCallback, useSyncExternalStore } from 'react';

import { cn } from '~/lib/utils';

export const THEME_STORAGE_KEY = 'pesoprint-theme';

/**
 * Runs synchronously in `<head>` before first paint so visitors returning in dark mode (or with a dark OS
 * preference) never see a light flash.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

type Theme = 'light' | 'dark';

const listeners = new Set<() => void>();

function readDomTheme(): Theme {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function subscribeTheme(listener: () => void): () => void {
    listeners.add(listener);
    if (typeof window === 'undefined') return () => listeners.delete(listener);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event: MediaQueryListEvent) => {
        try {
            if (localStorage.getItem(THEME_STORAGE_KEY)) return;
        } catch {
            // Ignore storage errors in restricted contexts.
        }
        document.documentElement.classList.toggle('dark', event.matches);
        for (const fn of listeners) fn();
    };
    media.addEventListener('change', onSystemChange);
    return () => {
        listeners.delete(listener);
        media.removeEventListener('change', onSystemChange);
    };
}

/**
 * Switches between Light and Dark mode, remembering the visitor's choice in localStorage.
 * Icons swap via CSS (`dark:hidden` / `hidden dark:block`) so SSR and hydration never flash or mismatch.
 */
export function ThemeToggle({ className }: { className?: string }) {
    const theme = useSyncExternalStore(subscribeTheme, readDomTheme, () => 'light');

    const toggle = useCallback(() => {
        const next: Theme = readDomTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', next === 'dark');
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // Ignore storage errors in private browsing.
        }
        for (const fn of listeners) fn();
    }, []);

    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

    return (
        <button
            type='button'
            onClick={toggle}
            aria-label={label}
            title={label}
            className={cn(
                'inline-flex size-8.5 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-subtle px-0 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-accent focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none sm:h-9 sm:w-auto sm:px-2.5',
                className,
            )}
        >
            <Sun className='hidden size-4 text-accent-ink dark:block' aria-hidden />
            <Moon className='block size-4 text-muted-foreground dark:hidden' aria-hidden />
            <span className='hidden text-xs font-medium text-muted-foreground lg:inline dark:hidden'>Dark</span>
            <span className='hidden text-xs font-medium text-muted-foreground dark:lg:inline'>Light</span>
        </button>
    );
}
