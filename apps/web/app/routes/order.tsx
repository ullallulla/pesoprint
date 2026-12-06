import {
    formatVatRate,
    isPaidStatus,
    PARCEL_SIZE_NAMES,
    type Order,
    type PaidOrderStatus,
    type ShippingAddress,
} from '@app/shared';
import { SignInButton } from '@clerk/react-router';
import { getAuth } from '@clerk/react-router/server';
import { ArrowLeft, CircleCheck, Library, LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { data, Link, useRevalidator } from 'react-router';
import { z } from 'zod';

import { ColourSwatch } from '~/components/colour-swatch';
import { FileDownloads } from '~/components/file-downloads';
import { OrderProgress, Shipment } from '~/components/order-progress';
import { Button } from '~/components/ui/button';
import { cartCount, clearCheckout, readCart, readCheckout, saveCart, withoutBought } from '~/lib/cart.server';
import { formatPrice } from '~/lib/format';
import { getOrder } from '~/lib/orders.server';
import { printOptionText } from '~/lib/print-option';

import type { Route } from './+types/order';

export const meta: Route.MetaFunction = () => [
    { title: 'Your order – Pesoprint' },
    { name: 'robots', content: 'noindex' },
];

/**
 * `/orders/:id`: where Stripe sends the buyer after paying. The API checks a pending order with Stripe
 * before answering, so it's usually paid by the time this page shows. Once paid, what the checkout took
 * leaves the cart.
 */
export async function loader(args: Route.LoaderArgs) {
    if (!z.uuid().safeParse(args.params.id).success) throw data(null, { status: 404 });
    const { isAuthenticated } = await getAuth(args);
    if (!isAuthenticated) return { order: null };

    const order = await getOrder(args, args.params.id);
    // Only for the order this browser just checked out, and only once: opening an old order (from the order
    // list or an email) leaves today's cart alone.
    const checkout = await readCheckout(args.request);
    if (checkout?.orderId !== order.id || order.status === 'pending') return { order };

    const headers = new Headers();
    headers.append('Set-Cookie', await clearCheckout(args.request));
    // Not paid (cancelled): the cart still holds what the buyer meant to buy.
    if (!isPaidStatus(order.status)) return data({ order }, { headers });

    const kept = withoutBought(await readCart(args.request), checkout.items);
    headers.append('Set-Cookie', await saveCart(args.request, kept));
    // `cartCount` corrects the header, whose loader read the cart before this one changed it.
    return data({ order, cartCount: cartCount(kept) }, { headers });
}

export default function OrderPage({ loaderData }: Route.ComponentProps) {
    const { order } = loaderData;
    return (
        <main className='mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6'>
            {!order ? (
                <SignInFirst />
            ) : isPaidStatus(order.status) ? (
                <Paid order={{ ...order, status: order.status }} />
            ) : order.status === 'pending' ? (
                <Pending />
            ) : (
                <NotPaid order={order} />
            )}
        </main>
    );
}

function SignInFirst() {
    return (
        <>
            <h1 className='text-3xl font-bold tracking-[-0.025em]'>Sign in to see your order</h1>
            <SignInButton mode='modal'>
                <Button className='self-start'>Sign in</Button>
            </SignInButton>
        </>
    );
}

const HEADINGS: Record<PaidOrderStatus, string> = {
    paid: 'Thank you for your order',
    printing: 'Your order is being printed',
    shipped: 'Your order is on its way',
    delivered: 'Your order was delivered',
};

function Paid({ order }: { order: Order & { status: PaidOrderStatus } }) {
    const hasFiles = order.items.some((item) => item.type === 'digital');
    const hasPrints = order.items.some((item) => item.type === 'print');

    const files = hasFiles ? ' Your files are ready to download, here or any time from your library.' : '';

    return (
        <>
            <div className='flex flex-col gap-2'>
                <Link
                    to='/orders'
                    className='inline-flex items-center gap-1 self-start text-sm font-medium text-muted-foreground hover:text-foreground'
                >
                    <ArrowLeft className='size-4' aria-hidden />
                    Your orders
                </Link>
                <h1 className='flex items-center gap-3 text-3xl font-bold tracking-[-0.025em]'>
                    {order.status === 'paid' && (
                        <CircleCheck className='size-8 text-primary dark:text-accent-ink' aria-hidden />
                    )}
                    {HEADINGS[order.status]}
                </h1>
                <p className='text-muted-foreground'>
                    {order.status === 'paid' && 'Payment received.'}
                    {order.status === 'paid' &&
                        hasPrints &&
                        ' We’ll print your order and post it to the address below.'}
                    {order.status === 'printing' &&
                        'We’ll post it to the address below, and add the tracking number here.'}
                    {order.status === 'shipped' && 'Follow it with the tracking number below.'}
                    {order.status === 'delivered' && 'We hope you enjoy it.'}
                    {files}
                </p>
            </div>

            {order.parcelSize && (
                <section
                    aria-label='Delivery'
                    className='flex flex-col gap-4 rounded-xl border border-border bg-card p-5'
                >
                    <OrderProgress status={order.status} />
                    <Shipment
                        carrier={order.carrier}
                        trackingNumber={order.trackingNumber}
                        shippedAt={order.shippedAt}
                        deliveredAt={order.deliveredAt}
                    />
                </section>
            )}

            <ul className='flex flex-col gap-4'>
                {order.items.map((item, index) => (
                    <li key={index} className='flex flex-col gap-2.5 rounded-xl border border-border bg-card p-5'>
                        <div className='flex items-start justify-between gap-4'>
                            <Link
                                to={`/models/${item.slug}`}
                                className='font-semibold hover:text-accent-ink hover:underline'
                            >
                                {item.quantity > 1 && `${item.quantity} × `}
                                {item.title}
                            </Link>
                            <span className='font-medium tabular-nums'>
                                {formatPrice(item.unitPriceCents * item.quantity)}
                            </span>
                        </div>
                        {item.print ? (
                            <p className='flex items-center gap-1.5 text-sm text-muted-foreground'>
                                {item.print.colours.length > 0 && (
                                    <ColourSwatch colours={item.print.colours} className='size-3.5' />
                                )}
                                Print · {printOptionText(item.print)}
                            </p>
                        ) : item.files.length === 0 ? (
                            <p className='text-sm text-muted-foreground'>
                                This model has no files right now. Contact us and we&apos;ll sort it out.
                            </p>
                        ) : (
                            <FileDownloads slug={item.slug} files={item.files} />
                        )}
                    </li>
                ))}
            </ul>

            {hasFiles && (
                <Button asChild variant='outline' className='self-start'>
                    <Link to='/library'>
                        <Library aria-hidden />
                        Go to your library
                    </Link>
                </Button>
            )}

            {order.shippingAddress && <ShipsTo address={order.shippingAddress} />}

            <OrderTotals order={order} />
        </>
    );
}

function ShipsTo({ address }: { address: ShippingAddress }) {
    return (
        <section
            aria-labelledby='ships-to-heading'
            className='flex flex-col gap-1.5 rounded-xl border border-border bg-surface-subtle p-5 text-sm'
        >
            <h2 id='ships-to-heading' className='font-semibold'>
                Ships to
            </h2>
            <address className='leading-relaxed text-muted-foreground not-italic'>
                {address.name}
                <br />
                {address.line1}
                {address.line2 && (
                    <>
                        <br />
                        {address.line2}
                    </>
                )}
                <br />
                {address.postalCode} {address.city}
                {address.country !== 'FI' && (
                    <>
                        <br />
                        {address.country}
                    </>
                )}
            </address>
        </section>
    );
}

function OrderTotals({ order }: { order: Order }) {
    return (
        <dl className='grid grid-cols-[1fr_auto] gap-y-1.5 border-t border-border pt-4 text-sm'>
            {order.parcelSize && (
                <>
                    <dt className='text-muted-foreground'>Shipping ({PARCEL_SIZE_NAMES[order.parcelSize]} parcel)</dt>
                    <dd className='text-right text-muted-foreground tabular-nums'>
                        {formatPrice(order.shippingCents)}
                    </dd>
                </>
            )}
            <dt className='font-semibold'>Total paid</dt>
            <dd className='text-right font-semibold tabular-nums'>{formatPrice(order.totalCents)}</dd>
            <dt className='text-muted-foreground'>Includes VAT {formatVatRate(order.vatRateBp)}</dt>
            <dd className='text-right text-muted-foreground tabular-nums'>{formatPrice(order.taxCents)}</dd>
            <dt className='text-muted-foreground'>Order</dt>
            <dd className='text-right font-mono text-xs text-muted-foreground'>{order.id}</dd>
        </dl>
    );
}

/** Seconds between checks, and how many before saying it's taking a while (about a minute). */
const POLL_SECONDS = 2;
const MAX_POLLS = 30;

/** Usually only for a moment: the API asks Stripe on every check, and the webhook arrives too. */
function Pending() {
    const { revalidate, state } = useRevalidator();
    const [polls, setPolls] = useState(0);
    const slow = polls >= MAX_POLLS;

    useEffect(() => {
        if (slow || state !== 'idle') return;
        const timer = setTimeout(() => {
            setPolls((count) => count + 1);
            void revalidate();
        }, POLL_SECONDS * 1000);
        return () => clearTimeout(timer);
    }, [polls, revalidate, slow, state]);

    return slow ? (
        <>
            <h1 className='text-3xl font-bold tracking-[-0.025em]'>Your payment is still being processed</h1>
            <p className='text-muted-foreground'>
                Some payment methods take longer to confirm. You can leave this page: come back to it later, and it will
                show your order once the payment has gone through.
            </p>
            <Button
                variant='outline'
                className='self-start'
                onClick={() => {
                    setPolls(0);
                    void revalidate();
                }}
            >
                Check again
            </Button>
        </>
    ) : (
        <>
            <h1 className='flex items-center gap-3 text-3xl font-bold tracking-[-0.025em]'>
                <LoaderCircle className='size-7 animate-spin text-muted-foreground' aria-hidden />
                Confirming your payment
            </h1>
            <p className='text-muted-foreground'>This usually takes a few seconds. The page updates by itself.</p>
        </>
    );
}

function NotPaid({ order }: { order: Order }) {
    const refunded = order.status === 'refunded';
    return (
        <>
            <h1 className='text-3xl font-bold tracking-[-0.025em]'>
                {refunded ? 'This order was refunded' : 'The payment didn’t go through'}
            </h1>
            <p className='text-muted-foreground'>
                {refunded
                    ? 'The money was returned to the card or account you paid with. Depending on your bank, it can take 5–10 business days to show.'
                    : 'Nothing was charged. The payment was cancelled, failed, or the time to pay ran out. Your cart still has everything in it.'}
            </p>
            {!refunded && (
                <Button asChild className='self-start'>
                    <Link to='/cart'>Back to cart</Link>
                </Button>
            )}
        </>
    );
}
