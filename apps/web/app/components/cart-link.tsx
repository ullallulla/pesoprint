import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';

/** The header's cart button, with how many items are in it. */
export function CartLink({ count }: { count: number }) {
    const label = count === 0 ? 'Cart, empty' : `Cart, ${count} ${count === 1 ? 'item' : 'items'}`;
    return (
        <Link
            to='/cart'
            aria-label={label}
            className='relative inline-flex size-8.5 items-center justify-center gap-1.5 rounded-lg px-0 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none sm:h-9 sm:w-auto sm:px-2.5'
        >
            <ShoppingCart className='size-[1.15rem] text-muted-foreground' aria-hidden />
            <span className='hidden text-sm sm:inline' aria-hidden>
                Cart
            </span>
            {count > 0 && (
                <span
                    className='flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[0.6875rem] leading-none font-semibold text-primary-foreground tabular-nums'
                    aria-hidden
                >
                    {count}
                </span>
            )}
        </Link>
    );
}
