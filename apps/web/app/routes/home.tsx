import type { CatalogProductCard } from '@app/shared';
import { ArrowRight, Search } from 'lucide-react';
import { Form, Link } from 'react-router';

import { ProductGrid } from '~/components/catalog/product-grid';
import { Button } from '~/components/ui/button';
import { Pictogram, WAYS, type WayKind } from '~/components/ways';
import { getCategoryTree, getHome } from '~/lib/catalog.server';
import { pageMeta, SITE_NAME } from '~/lib/seo';
import { absoluteUrl } from '~/lib/site.server';

import type { Route } from './+types/home';

/** Cards per home section: one row on a wide screen. */
const HOME_ROW = 4;

const DESCRIPTION = 'Download free 3D models, buy model files, or order them printed in your colour and material.';

export async function loader() {
    const [home, categories] = await Promise.all([getHome(), getCategoryTree()]);
    // One row each, and nothing twice: a calm front page, not a wall of thumbnails.
    const featured = home.featured.slice(0, HOME_ROW);
    const shown = new Set(featured.map((product) => product.slug));
    return {
        featured,
        newest: home.newest.filter((product) => !shown.has(product.slug)).slice(0, HOME_ROW),
        categories: categories.filter((category) => category.productCount > 0),
        url: absoluteUrl('/'),
        image: home.featured[0]?.cover?.url ?? null,
    };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
    pageMeta({ title: SITE_NAME, description: DESCRIPTION, url: loaderData?.url ?? '/', image: loaderData?.image });

const SIGNS: { kind: WayKind; text: string; to: string }[] = [
    { kind: 'free', text: 'Download it and print it yourself. No account needed.', to: '/models?offer=free' },
    { kind: 'file', text: 'Pay once, then download it from your library any time.', to: '/models?offer=paid' },
    { kind: 'print', text: 'Choose a material and colour. Printed to order and posted.', to: '/models?offer=print' },
];

export default function Home({ loaderData }: Route.ComponentProps) {
    const { featured, newest, categories } = loaderData;

    return (
        <main className='flex-1'>
            <div className='mx-auto flex w-full max-w-[84rem] flex-col px-4 md:px-6'>
                <section aria-labelledby='home-heading' className='flex flex-col gap-6 pt-8 pb-8 md:pt-10'>
                    <div className='grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end'>
                        <div className='flex flex-col gap-4'>
                            <h1
                                id='home-heading'
                                className='font-sign text-[clamp(2.6rem,5vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.035em]'
                            >
                                Every model, three&nbsp;ways.
                            </h1>
                            <p className='max-w-[46ch] text-lg leading-relaxed text-ink-soft'>
                                A one-person studio for 3D models. Download a file, buy one, or have it printed in the
                                material and colour you choose.
                            </p>
                        </div>
                        <search>
                            <Form method='get' action='/models' className='flex flex-col gap-2'>
                                <label htmlFor='home-search' className='font-sign text-sm font-semibold'>
                                    Find a model
                                </label>
                                <div className='flex gap-2'>
                                    <div className='relative flex-1'>
                                        <Search
                                            className='pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink-soft'
                                            aria-hidden
                                        />
                                        <input
                                            id='home-search'
                                            type='search'
                                            name='q'
                                            placeholder='Clip, planter, dice tower…'
                                            className='h-13 w-full rounded-md border border-rule-strong bg-panel pr-3 pl-11 text-base text-ink transition-colors placeholder:text-ink-soft hover:border-ink-soft'
                                        />
                                    </div>
                                    <Button type='submit' size='lg' className='h-13'>
                                        Search
                                    </Button>
                                </div>
                            </Form>
                        </search>
                    </div>

                    <nav aria-label='Three ways to get a model'>
                        <ul className='grid gap-3 md:grid-cols-3'>
                            {SIGNS.map((sign) => (
                                <li key={sign.kind}>
                                    <Link
                                        to={sign.to}
                                        className='panel group flex h-full items-center gap-4 p-4 transition-[border-color,box-shadow,transform] duration-200 ease-out-quart hover:-translate-y-0.5 hover:border-ink-soft hover:shadow-[0_10px_24px_-16px_oklch(0.22_0.005_270/0.4)] motion-reduce:hover:translate-y-0 md:p-5'
                                    >
                                        <Pictogram kind={sign.kind} className='size-12 rounded-lg' />
                                        <span className='flex min-w-0 flex-1 flex-col gap-0.5'>
                                            <span className='font-sign text-lg font-bold tracking-[-0.01em]'>
                                                {WAYS[sign.kind].name}
                                            </span>
                                            <span className='text-sm leading-snug text-ink-soft'>{sign.text}</span>
                                        </span>
                                        <ArrowRight
                                            className='size-5 shrink-0 text-ink-soft transition-transform duration-200 ease-out-quart group-hover:translate-x-1 group-hover:text-ink motion-reduce:group-hover:translate-x-0'
                                            aria-hidden
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </section>

                <ProductSection id='featured' title='Featured' products={featured} eagerCount={4} />
                <ProductSection id='newest' title='New models' products={newest} eagerCount={0} />

                {categories.length > 0 && (
                    <section
                        aria-labelledby='categories-heading'
                        className='flex flex-col gap-5 border-t border-rule py-14'
                    >
                        <h2 id='categories-heading' className='font-sign text-2xl font-bold tracking-[-0.02em]'>
                            Browse by category
                        </h2>
                        <ul className='grid gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-2'>
                            {categories.map((category) => (
                                <li key={category.slug} className='bg-panel md:last:odd:col-span-2'>
                                    <Link
                                        to={`/categories/${category.slug}`}
                                        className='group flex h-full items-center gap-4 px-5 py-4 transition-colors hover:bg-ground'
                                    >
                                        <span className='flex min-w-0 flex-1 flex-col gap-0.5'>
                                            <span className='font-sign text-lg font-semibold'>{category.name}</span>
                                            {category.description && (
                                                <span className='text-sm text-ink-soft'>{category.description}</span>
                                            )}
                                        </span>
                                        <span className='font-sign text-sm text-ink-soft tabular-nums'>
                                            {category.productCount === 1
                                                ? '1 model'
                                                : `${category.productCount} models`}
                                        </span>
                                        <ArrowRight
                                            className='size-4 shrink-0 text-ink-soft transition-transform duration-200 ease-out-quart group-hover:translate-x-1 group-hover:text-ink motion-reduce:group-hover:translate-x-0'
                                            aria-hidden
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </main>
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
        <section aria-labelledby={`${id}-heading`} className='flex flex-col gap-4 border-t border-rule pt-7 pb-10'>
            <div className='flex items-baseline justify-between gap-4'>
                <h2 id={`${id}-heading`} className='font-sign text-2xl font-bold tracking-[-0.02em]'>
                    {title}
                </h2>
                <Link
                    to='/models'
                    className='group flex items-center gap-1 font-sign text-sm font-semibold text-ink-soft hover:text-ink'
                >
                    See all models
                    <ArrowRight
                        className='size-4 transition-transform duration-200 ease-out-quart group-hover:translate-x-0.5'
                        aria-hidden
                    />
                </Link>
            </div>
            <ProductGrid products={products} eagerCount={eagerCount} />
        </section>
    );
}
