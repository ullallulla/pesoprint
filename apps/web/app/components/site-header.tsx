import { Search } from 'lucide-react';
import { Form, Link, NavLink } from 'react-router';

import { BrandMark } from '~/components/brand-mark';
import { ThemeToggle } from '~/components/theme-toggle';
import { Input } from '~/components/ui/input';
import { cn } from '~/lib/utils';

const navItems = [{ to: '/models', label: 'Models' }];

/** `children` is the right-hand side (cart / sign-in / user menu). Error pages render the header without it. */
export function SiteHeader({ children }: { children?: React.ReactNode }) {
    return (
        <header className='sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/85 dark:bg-surface-subtle/95 dark:supports-[backdrop-filter]:bg-surface-subtle/85'>
            <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-17 sm:gap-4 sm:px-6'>
                <div className='flex min-w-0 items-center gap-2 sm:gap-6'>
                    <Link
                        to='/'
                        className='inline-flex shrink-0 items-center gap-2 rounded-md text-lg font-bold tracking-tight text-foreground transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:gap-2.5 sm:text-xl'
                    >
                        <BrandMark className='size-6 sm:size-7' />
                        <span>Pesoprint</span>
                    </Link>
                    <nav aria-label='Main' className='flex items-center gap-1'>
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-lg px-2 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:px-3 sm:text-sm',
                                        isActive
                                            ? 'bg-accent text-foreground'
                                            : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                                    )
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <search className='relative hidden max-w-md flex-1 md:block'>
                    <Form method='get' action='/models'>
                        <Search
                            className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground'
                            aria-hidden
                        />
                        <Input
                            type='search'
                            name='q'
                            placeholder='Search models...'
                            aria-label='Search models'
                            className='h-10 rounded-full border-input bg-surface-subtle pl-10 text-sm shadow-none placeholder:text-muted-foreground focus-visible:bg-background dark:bg-card dark:focus-visible:bg-background'
                        />
                    </Form>
                </search>

                <div className='flex shrink-0 items-center gap-1 sm:gap-2'>
                    <Link
                        to='/models'
                        className='inline-flex size-8.5 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:size-9 md:hidden'
                        aria-label='Search models'
                    >
                        <Search className='size-4.5 sm:size-5' aria-hidden />
                    </Link>
                    <ThemeToggle />
                    {children}
                </div>
            </div>
        </header>
    );
}
