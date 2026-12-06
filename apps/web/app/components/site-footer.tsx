import { Link } from 'react-router';

import { CookieSettingsButton } from '~/components/analytics';
import { BrandMark } from '~/components/brand-mark';

// Computed once per server start, outside render, so rendering stays pure.
const currentYear = new Date().getFullYear();

const linkClass =
    'text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

export function SiteFooter() {
    return (
        <footer className='mt-auto border-t border-border bg-surface-subtle'>
            <div className='mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between'>
                <div className='flex flex-col gap-1.5'>
                    <Link to='/' className='inline-flex w-fit items-center gap-2 text-base font-bold tracking-tight'>
                        <BrandMark className='size-5' />
                        <span>Pesoprint</span>
                    </Link>
                    <p className='text-sm text-muted-foreground'>
                        3D models to download or order printed in stocked materials. EUR prices include VAT.
                    </p>
                </div>

                <div className='flex flex-col gap-3 md:items-end'>
                    <nav aria-label='Shop' className='flex flex-wrap items-center gap-x-5 gap-y-2'>
                        <Link to='/models' className={linkClass}>
                            All models
                        </Link>
                        <Link to='/models?offer=free' className={linkClass}>
                            Free downloads
                        </Link>
                        <Link to='/models?offer=print' className={linkClass}>
                            Printed to order
                        </Link>
                        <Link to='/cart' className={linkClass}>
                            Cart
                        </Link>
                    </nav>
                    <nav aria-label='Legal' className='flex flex-wrap items-center gap-x-5 gap-y-2'>
                        <Link to='/terms' className={linkClass}>
                            Terms of use
                        </Link>
                        <Link to='/privacy' className={linkClass}>
                            Privacy policy
                        </Link>
                        {/* Only when analytics are on: otherwise there's nothing optional to choose. */}
                        <CookieSettingsButton className={linkClass} />
                        <span className='text-sm text-muted-foreground'>© {currentYear} Pesoprint</span>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
