import { isFreeDownload, isPaidFile, offersPrint, type CatalogProductCard } from '@app/shared';
import { ArrowRight, Box, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

import { ProductGrid } from '~/components/catalog/product-grid';
import { Button } from '~/components/ui/button';
import { getCategoryTree, getHome } from '~/lib/catalog.server';
import { pageMeta, SITE_NAME } from '~/lib/seo';
import { absoluteUrl } from '~/lib/site.server';
import { cn } from '~/lib/utils';

import type { Route } from './+types/home';

const DESCRIPTION = 'Download free 3D models, buy model files, or order them printed in your colour and material.';

export async function loader() {
    const [home, categories] = await Promise.all([getHome(), getCategoryTree()]);
    return {
        ...home,
        categories: categories.filter((category) => category.productCount > 0),
        url: absoluteUrl('/'),
        image: home.featured[0]?.cover?.url ?? null,
    };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
    pageMeta({ title: SITE_NAME, description: DESCRIPTION, url: loaderData?.url ?? '/', image: loaderData?.image });

export default function Home({ loaderData }: Route.ComponentProps) {
    const { featured, newest, categories } = loaderData;
    const featuredRow = featured.slice(0, 4);
    const featuredSlugs = new Set(featuredRow.map((product) => product.slug));
    const newestUnique = newest.filter((product) => !featuredSlugs.has(product.slug));
    const newestRow = (newestUnique.length > 0 ? newestUnique : newest).slice(0, 4);
    // Showcase two distinct dual-path models (both digital file and physical print) in native 4:3 panels so renders never crop.
    const isDualPath = (product: CatalogProductCard) =>
        (isFreeDownload(product) || isPaidFile(product)) && offersPrint(product);
    const showcasePool = [...newestUnique, ...featuredRow].filter((product) => product.cover !== null);
    const dualPathPool = showcasePool.filter(isDualPath);
    const showcaseItems = (dualPathPool.length >= 2 ? dualPathPool : showcasePool).slice(0, 2);

    const categoryGridClass =
        categories.length === 5
            ? 'sm:grid-cols-2 lg:grid-cols-5'
            : categories.length === 3
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : 'sm:grid-cols-2 lg:grid-cols-4';

    return (
        <main className='mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 pt-7 pb-16 sm:px-6 md:gap-12 md:pt-8 md:pb-20'>
            <section
                aria-labelledby='hero-heading'
                className='grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10'
            >
                <div className='flex flex-col items-start gap-4'>
                    <h1
                        id='hero-heading'
                        className='text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-foreground sm:text-[2.75rem]'
                    >
                        3D models, ready to print.
                    </h1>
                    <p className='max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]'>
                        Download free models, buy STL and 3MF files for your own printer, or let us print and ship them
                        in stocked materials and colours.
                    </p>
                    <div className='flex flex-wrap items-center gap-4 pt-1'>
                        <Button asChild size='lg'>
                            <Link to='/models'>
                                Browse models
                                <ArrowRight aria-hidden />
                            </Link>
                        </Button>
                        <Link
                            to='/models?offer=free'
                            className='text-sm font-semibold text-accent-ink underline decoration-accent-ink/40 underline-offset-4 transition-colors hover:decoration-accent-ink focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'
                        >
                            Free downloads
                        </Link>
                    </div>
                </div>

                <HeroShowcase items={showcaseItems} />
            </section>

            <ProductSection id='featured' title='Featured' products={featuredRow} eagerCount={4} />
            <ProductSection id='newest' title='New models' products={newestRow} eagerCount={4} />

            {categories.length > 0 && (
                <section aria-labelledby='categories-heading' className='flex flex-col gap-4'>
                    <div className='flex items-baseline justify-between gap-4 border-b border-border pb-3'>
                        <h2 id='categories-heading' className='text-2xl font-bold tracking-[-0.02em]'>
                            Categories
                        </h2>
                        <Link
                            to='/models'
                            className='inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline'
                        >
                            All models
                            <ArrowRight className='size-3.5' aria-hidden />
                        </Link>
                    </div>
                    <ul className={cn('grid gap-4', categoryGridClass)}>
                        {categories.map((category) => (
                            <li key={category.slug}>
                                <Link
                                    to={`/categories/${category.slug}`}
                                    className='group flex h-full flex-col justify-between gap-3 rounded-xl border border-border bg-surface-subtle p-4 transition-[border-color,background-color] duration-150 hover:border-primary/50 hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'
                                >
                                    <div className='flex flex-col gap-1'>
                                        <span className='flex items-center justify-between gap-2 font-semibold text-foreground'>
                                            {category.name}
                                            <ChevronRight
                                                className='size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground'
                                                aria-hidden
                                            />
                                        </span>
                                        {category.description && (
                                            <span className='text-sm leading-snug text-muted-foreground'>
                                                {category.description}
                                            </span>
                                        )}
                                    </div>
                                    <span className='text-xs font-medium text-muted-foreground tabular-nums'>
                                        {category.productCount === 1 ? '1 model' : `${category.productCount} models`}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
}

function HeroShowcase({ items }: { items: CatalogProductCard[] }) {
    if (items.length === 0) {
        return (
            <div className='flex aspect-[8/3.5] w-full flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface-stage text-muted-foreground'>
                <Box className='size-12 text-primary/60 dark:text-accent-ink/70' aria-hidden />
                <span className='text-sm font-medium'>Models appear here once published</span>
            </div>
        );
    }

    return (
        <div className='overflow-hidden rounded-xl border border-border bg-surface-stage'>
            <div className='grid grid-cols-2 divide-x divide-border/70'>
                {items.map((product) => (
                    <Link
                        key={product.slug}
                        to={`/models/${product.slug}`}
                        prefetch='intent'
                        aria-label={product.title}
                        className='group relative block aspect-[4/3] overflow-hidden bg-surface-stage focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:after:pointer-events-none dark:after:absolute dark:after:inset-0 dark:after:bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(17,18,16,0.34)_100%)]'
                    >
                        {product.cover ? (
                            <img
                                src={product.cover.url}
                                alt={product.cover.alt}
                                width={product.cover.width}
                                height={product.cover.height}
                                fetchPriority='high'
                                decoding='async'
                                className='size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] dark:brightness-[0.82] dark:contrast-[1.06]'
                            />
                        ) : (
                            <div className='flex size-full items-center justify-center text-muted-foreground'>
                                <Box className='size-10' aria-hidden />
                            </div>
                        )}
                    </Link>
                ))}
            </div>
            <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border bg-surface-subtle px-4 py-2.5 text-xs text-muted-foreground'>
                <span className='font-medium text-foreground'>Printed in stocked PLA &amp; PETG</span>
                <span>3D preview · EUR incl. VAT</span>
            </div>
        </div>
    );
}

function ProductSection({
    id,
    title,
    products,
    eagerCount,
}: {
    id: string;
    title: string;
    products: CatalogProductCard[];
    eagerCount: number;
}) {
    if (products.length === 0) return null;
    return (
        <section aria-labelledby={`${id}-heading`} className='flex flex-col gap-4'>
            <div className='flex items-baseline justify-between gap-4 border-b border-border pb-3'>
                <h2 id={`${id}-heading`} className='text-2xl font-bold tracking-[-0.02em]'>
                    {title}
                </h2>
                <Link
                    to='/models'
                    className='inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline'
                >
                    See all models
                    <ArrowRight className='size-3.5' aria-hidden />
                </Link>
            </div>
            <ProductGrid products={products} eagerCount={eagerCount} />
        </section>
    );
}
