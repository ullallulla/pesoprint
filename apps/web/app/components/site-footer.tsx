import { Link } from 'react-router';

import { CookieSettingsButton } from '~/components/analytics';

// Computed once per server start, outside render, so rendering stays pure.
const currentYear = new Date().getFullYear();

const linkClass =
    'font-sign text-[0.9375rem] font-medium text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline';

export function SiteFooter() {
    return (
        <footer className='bg-ink text-white/75'>
            <div className='mx-auto grid max-w-[84rem] gap-10 px-4 pt-12 pb-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:px-6'>
                <div className='flex max-w-sm flex-col items-start gap-4'>
                    <Link
                        to='/'
                        className='flex items-center gap-2 font-sign text-xl font-bold tracking-[-0.02em] text-white'
                    >
                        <span
                            aria-hidden
                            className='inline-flex size-7 items-center justify-center rounded-md bg-white font-sign text-base font-bold text-ink'
                        >
                            P
                        </span>
                        Pesoprint
                    </Link>
                    <p className='text-sm leading-relaxed'>
                        A one-person studio for 3D models: free files, files to buy, and prints made to order. Prints
                        ship within Finland for now.
                    </p>
                </div>
                <nav aria-label='Shop'>
                    <h2 className='mb-3 font-sign text-sm font-bold text-white'>Shop</h2>
                    <ul className='flex flex-col gap-2'>
                        <li>
                            <Link to='/models' className={linkClass}>
                                All models
                            </Link>
                        </li>
                        <li>
                            <Link to='/models?offer=free' className={linkClass}>
                                Free files
                            </Link>
                        </li>
                        <li>
                            <Link to='/models?offer=paid' className={linkClass}>
                                Files to buy
                            </Link>
                        </li>
                        <li>
                            <Link to='/models?offer=print' className={linkClass}>
                                Prints
                            </Link>
                        </li>
                    </ul>
                </nav>
                <nav aria-label='Legal'>
                    <h2 className='mb-3 font-sign text-sm font-bold text-white'>The small print</h2>
                    <ul className='flex flex-col items-start gap-2'>
                        <li>
                            <Link to='/terms' className={linkClass}>
                                Terms of use
                            </Link>
                        </li>
                        <li>
                            <Link to='/privacy' className={linkClass}>
                                Privacy policy
                            </Link>
                        </li>
                        {/* Only when analytics are on: otherwise there's nothing optional to choose. */}
                        <li className='empty:hidden'>
                            <CookieSettingsButton className={linkClass} />
                        </li>
                    </ul>
                </nav>
            </div>
            <div className='mx-auto max-w-[84rem] border-t border-white/15 px-4 py-5 text-xs md:px-6'>
                <p>© {currentYear} Pesoprint. All rights reserved.</p>
            </div>
        </footer>
    );
}
