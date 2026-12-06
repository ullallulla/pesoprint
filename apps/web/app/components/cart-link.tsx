import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';

/** The header's cart button, with how many items are in it. */
export function CartLink({ count }: { count: number }) {
    const label = count === 0 ? 'Cart, empty' : `Cart, ${count} ${count === 1 ? 'item' : 'items'}`;
    return (
        <Link
            to='/cart'
            aria-label={label}
            className='relative rounded-md p-2 text-ink transition-colors hover:bg-secondary'
        >
            <ShoppingCart className='size-5' aria-hidden />
            {count > 0 && (
                <span
                    className='absolute -top-0.5 -right-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-ink px-1 font-sign text-[0.6875rem] leading-none font-bold text-white tabular-nums'
                    aria-hidden
                >
                    {count}
                </span>
            )}
        </Link>
    );
}
