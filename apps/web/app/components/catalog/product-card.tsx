import type { CatalogProductCard } from '@app/shared';
import { Box, Download, Star } from 'lucide-react';
import { Fragment } from 'react';
import { Link } from 'react-router';

import { formatRating } from '~/components/rating-stars';
import { formatCount, offerLines } from '~/lib/format';

interface ProductCardProps {
    product: CatalogProductCard;
    /** Load the image right away (cards above the fold); others load lazily. */
    eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
    const offers = offerLines(product);
    const hasPaidOffer = offers.some((offer) => offer.kind !== 'free');

    return (
        <article className='group relative flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-[border-color,box-shadow] duration-150 focus-within:ring-2 focus-within:ring-ring hover:border-input hover:shadow-[0_6px_20px_-8px_rgba(24,25,22,0.14)] dark:hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)]'>
            <div className='relative aspect-[4/3] overflow-hidden border-b border-border/60 bg-surface-stage dark:after:pointer-events-none dark:after:absolute dark:after:inset-0 dark:after:bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(17,18,16,0.34)_100%)]'>
                {product.cover ? (
                    <img
                        src={product.cover.url}
                        alt={product.cover.alt}
                        width={product.cover.width}
                        height={product.cover.height}
                        loading={eager ? 'eager' : 'lazy'}
                        decoding='async'
                        className='size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] dark:brightness-[0.82] dark:contrast-[1.06]'
                    />
                ) : (
                    <div className='flex size-full items-center justify-center text-muted-foreground'>
                        <Box className='size-10' aria-hidden />
                    </div>
                )}
            </div>

            <div className='flex flex-1 flex-col gap-1.5 p-4'>
                <div className='flex items-start justify-between gap-2'>
                    <h3 className='text-[0.9875rem] leading-snug font-semibold text-foreground transition-colors group-hover:text-accent-ink'>
                        {/* The link covers the whole card (::after), so the card is one click target with one accessible name. */}
                        <Link
                            to={`/models/${product.slug}`}
                            prefetch='intent'
                            className='after:absolute after:inset-0 focus-visible:outline-none'
                        >
                            {product.title}
                        </Link>
                    </h3>
                    {product.rating && (
                        <p className='flex shrink-0 items-center gap-1 pt-0.5 text-xs text-muted-foreground tabular-nums'>
                            <Star className='size-3.5 fill-current text-star' aria-hidden />
                            <span>
                                <span className='sr-only'>Rated </span>
                                <span className='font-semibold text-foreground'>
                                    {formatRating(product.rating.average)}
                                </span>
                                <span className='sr-only'> out of 5 from</span> ({formatCount(product.rating.count)}
                                <span className='sr-only'> reviews</span>)
                            </span>
                        </p>
                    )}
                </div>

                {(product.category || product.downloadCount > 0) && (
                    <div className='flex items-center justify-between gap-2 text-xs text-muted-foreground'>
                        {product.category ? <span className='truncate'>{product.category.name}</span> : <span />}
                        {product.downloadCount > 0 && (
                            <p className='flex shrink-0 items-center gap-1 tabular-nums'>
                                <Download className='size-3.5' aria-hidden />
                                <span>
                                    {formatCount(product.downloadCount)}
                                    <span className='sr-only'> downloads</span>
                                </span>
                            </p>
                        )}
                    </div>
                )}

                <ul
                    className='mt-auto flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 pt-2 text-[0.8125rem] tabular-nums'
                    aria-label='Available as'
                >
                    {offers.map((offer, index) => (
                        <Fragment key={offer.kind}>
                            {index > 0 && (
                                <li aria-hidden className='text-muted-foreground/60'>
                                    ·
                                </li>
                            )}
                            <li
                                className={
                                    offer.kind === 'free'
                                        ? 'font-semibold text-accent-ink'
                                        : 'font-medium text-foreground'
                                }
                            >
                                {offer.label}
                            </li>
                        </Fragment>
                    ))}
                    {hasPaidOffer && (
                        <li aria-hidden className='text-[0.6875rem] font-normal text-muted-foreground'>
                            incl. VAT
                        </li>
                    )}
                </ul>
            </div>
        </article>
    );
}
