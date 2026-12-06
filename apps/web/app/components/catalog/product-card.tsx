import type { CatalogProductCard } from '@app/shared';
import { Box, Download, Star } from 'lucide-react';
import { Link } from 'react-router';

import { formatRating } from '~/components/rating-stars';
import { Pictogram, type WayKind } from '~/components/ways';
import { formatCount, formatPrice, offerLines } from '~/lib/format';

interface ProductCardProps {
    product: CatalogProductCard;
    /** Load the image right away (cards above the fold); others load lazily. */
    eager?: boolean;
}

/**
 * A model: its photo, name, and the three ways as signs, lit where the model offers that way and greyed where
 * it doesn't, so every card answers "how can I get this?" the same way.
 */
export function ProductCard({ product, eager = false }: ProductCardProps) {
    const offers = offerLines(product);
    const value: Record<WayKind, string | null> = {
        free: offers.some((offer) => offer.kind === 'free') ? 'Free' : null,
        file: offers.some((offer) => offer.kind === 'file') ? formatPrice(product.digitalPriceCents!) : null,
        print: offers.some((offer) => offer.kind === 'print')
            ? `from ${formatPrice(product.printBasePriceCents!)}`
            : null,
    };

    return (
        <article className='card-target panel group relative flex w-full flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-200 ease-out-quart hover:-translate-y-0.5 hover:border-rule-strong hover:shadow-[0_10px_24px_-14px_oklch(0.22_0.005_270/0.35)] motion-reduce:hover:translate-y-0'>
            <div className='aspect-[4/3] overflow-hidden bg-photo'>
                {product.cover ? (
                    <img
                        src={product.cover.url}
                        alt={product.cover.alt}
                        width={product.cover.width}
                        height={product.cover.height}
                        loading={eager ? 'eager' : 'lazy'}
                        decoding='async'
                        className='size-full object-cover'
                    />
                ) : (
                    <div className='flex size-full items-center justify-center text-ink-faint'>
                        <Box className='size-10' aria-hidden />
                    </div>
                )}
            </div>
            <div className='flex flex-1 flex-col gap-0.5 px-4 pt-3.5 pb-4'>
                <h3 className='font-sign text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em]'>
                    {/* The link covers the whole card (::after), so the card is one click target with one name. */}
                    <Link
                        to={`/models/${product.slug}`}
                        prefetch='intent'
                        className='card-link after:absolute after:inset-0'
                    >
                        {product.title}
                    </Link>
                </h3>
                <div className='flex items-baseline justify-between gap-3 text-xs text-ink-soft'>
                    <p className='truncate'>{product.category?.name ?? 'Uncategorised'}</p>
                    <div className='flex shrink-0 items-center gap-2.5 tabular-nums'>
                        {product.rating && (
                            <p className='flex items-center gap-1'>
                                <Star className='size-3 fill-current' aria-hidden />
                                <span>
                                    <span className='sr-only'>Rated </span>
                                    <span className='font-semibold text-ink'>
                                        {formatRating(product.rating.average)}
                                    </span>
                                    <span className='sr-only'> out of 5 from</span> ({formatCount(product.rating.count)}
                                    <span className='sr-only'> reviews</span>)
                                </span>
                            </p>
                        )}
                        {product.downloadCount > 0 && (
                            <p className='flex items-center gap-1'>
                                <Download className='size-3' aria-hidden />
                                <span>
                                    {formatCount(product.downloadCount)}
                                    <span className='sr-only'> downloads</span>
                                </span>
                            </p>
                        )}
                    </div>
                </div>
                <ul className='mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3' aria-label='Available as'>
                    {(['free', 'file', 'print'] as const).map((kind) => {
                        const offer = offers.find((line) => line.kind === kind);
                        return (
                            <li key={kind} className='flex items-center gap-1.5' aria-hidden={offer ? undefined : true}>
                                <Pictogram kind={kind} off={!offer} />
                                {offer && (
                                    <>
                                        <span className='sr-only'>{offer.label}</span>
                                        <span aria-hidden className='font-sign text-sm font-semibold'>
                                            {value[kind]}
                                        </span>
                                    </>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </article>
    );
}
