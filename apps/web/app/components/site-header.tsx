import { Search } from 'lucide-react';
import { Form, Link, NavLink, useLocation } from 'react-router';

import { cn } from '~/lib/utils';

// The three ways to get a model, straight from the top rail.
const navItems = [
    { to: '/models', label: 'All models' },
    { to: '/models?offer=free', label: 'Free files' },
    { to: '/models?offer=paid', label: 'Files to buy' },
    { to: '/models?offer=print', label: 'Prints' },
];

/** `children` is the right-hand side (cart, sign-in / user menu). Error pages render the header without it. */
export function SiteHeader({ children }: { children?: React.ReactNode }) {
    const location = useLocation();
    const here = location.pathname + location.search;

    return (
        <header className='sticky top-0 z-50 w-full border-b border-rule bg-panel'>
            <div className='mx-auto flex h-16 max-w-[84rem] items-center gap-3 px-4 md:gap-6 md:px-6'>
                <Link to='/' className='flex items-center gap-2 font-sign text-xl font-bold tracking-[-0.02em]'>
                    <span
                        aria-hidden
                        className='inline-flex size-7 items-center justify-center rounded-md bg-ink font-sign text-base font-bold text-white'
                    >
                        P
                    </span>
                    Pesoprint
                </Link>
                <nav aria-label='Main' className='hidden lg:block'>
                    <ul className='flex items-center'>
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end
                                    className={() =>
                                        cn(
                                            'relative flex h-16 items-center px-3 font-sign text-[0.9375rem] font-semibold text-ink-soft transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t-sm after:bg-transparent hover:text-ink',
                                            here === item.to && 'text-ink after:bg-signal',
                                        )
                                    }
                                    aria-current={here === item.to ? 'page' : undefined}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className='ml-auto flex items-center gap-1 sm:gap-2'>
                    <search className='hidden md:block'>
                        <Form method='get' action='/models' className='flex items-center'>
                            <label className='relative flex items-center'>
                                <Search
                                    className='pointer-events-none absolute left-2.5 size-4 text-ink-soft'
                                    aria-hidden
                                />
                                <span className='sr-only'>Search models</span>
                                <input
                                    type='search'
                                    name='q'
                                    placeholder='Search models'
                                    className='h-9 w-48 rounded-md border border-rule-strong bg-ground pr-2 pl-8 text-sm text-ink transition-colors placeholder:text-ink-soft hover:border-ink-soft xl:w-64'
                                />
                            </label>
                        </Form>
                    </search>
                    <Link
                        to='/models'
                        className='rounded-md p-2 text-ink-soft hover:bg-secondary hover:text-ink md:hidden'
                        aria-label='Search models'
                    >
                        <Search className='size-5' aria-hidden />
                    </Link>
                    {children}
                </div>
            </div>
        </header>
    );
}
