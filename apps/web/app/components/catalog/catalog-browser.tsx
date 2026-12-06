import { CATALOG_SORTS, type CatalogOffer, type CatalogProductList } from '@app/shared';
import { Search, SearchX } from 'lucide-react';
import { Form, Link, useNavigation, useSubmit } from 'react-router';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { catalogSearch, OFFER_LABELS, PAGE_SIZE, SORT_LABELS, type CatalogParams } from '~/lib/catalog-params';
import { Pictogram, type WayKind } from '~/components/ways';
import { cn } from '~/lib/utils';

import { Pagination } from './pagination';
import { ProductGrid } from './product-grid';

interface CatalogBrowserProps {
    list: CatalogProductList;
    params: CatalogParams;
    /** The page these filters belong to, e.g. `/models` or `/categories/toys`. */
    basePath: string;
}

/** Search, sort and offer filters with the results and pagination. Works without JavaScript (plain GET form). */
export function CatalogBrowser({ list, params, basePath }: CatalogBrowserProps) {
    const navigation = useNavigation();
    const submit = useSubmit();
    const loading = navigation.state === 'loading' && navigation.location.pathname === basePath;
    const pageCount = Math.max(1, Math.ceil(list.total / PAGE_SIZE));
    // The first option is "no explicit sort": best match while searching, newest otherwise.
    // That way a new search isn't stuck with the previous search's sort.
    const defaultSort = params.q ? 'relevance' : 'newest';
    const sorts = CATALOG_SORTS.filter((sort) => sort !== defaultSort && sort !== 'relevance');

    /** Submits the form without empty fields, so URLs stay short (`?q=clip`, not `?q=clip&sort=`). */
    function submitFilters(form: HTMLFormElement) {
        const search = new URLSearchParams();
        for (const [name, value] of new FormData(form)) {
            if (typeof value === 'string' && value.trim()) search.set(name, value.trim());
        }
        void submit(search, { method: 'get', action: basePath });
    }

    const href = (changes: Partial<CatalogParams>) => `${basePath}${catalogSearch({ ...params, page: 1, ...changes })}`;

    return (
        <div className='flex flex-col gap-6'>
            <search>
                <Form
                    method='get'
                    action={basePath}
                    onSubmit={(event) => {
                        event.preventDefault();
                        submitFilters(event.currentTarget);
                    }}
                    className='flex flex-col gap-3 sm:flex-row sm:items-center'
                >
                    <div className='relative flex-1'>
                        <Search
                            className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
                            aria-hidden
                        />
                        <Input
                            type='search'
                            name='q'
                            defaultValue={params.q ?? ''}
                            key={params.q ?? ''}
                            placeholder='Search models'
                            aria-label='Search models'
                            className='pl-9'
                        />
                    </div>
                    {params.offer && <input type='hidden' name='offer' value={params.offer} />}
                    <label className='flex items-center gap-2 font-sign text-sm font-semibold text-ink-soft'>
                        Sort
                        <select
                            name='sort'
                            defaultValue={params.sort ?? ''}
                            key={params.sort ?? ''}
                            onChange={(event) => event.currentTarget.form && submitFilters(event.currentTarget.form)}
                            className='h-10 cursor-pointer rounded-md border border-rule-strong bg-panel px-3 font-sans text-sm font-normal text-ink transition-colors hover:border-ink-soft'
                        >
                            <option value=''>{SORT_LABELS[defaultSort]}</option>
                            {sorts.map((sort) => (
                                <option key={sort} value={sort}>
                                    {SORT_LABELS[sort]}
                                </option>
                            ))}
                        </select>
                    </label>
                    <Button type='submit'>Search</Button>
                </Form>
            </search>

            <div className='flex flex-wrap items-center gap-3'>
                <nav aria-label='Filter by how the model is offered'>
                    <ul className='flex flex-wrap gap-2'>
                        <li>
                            <FilterLink to={href({ offer: undefined })} active={!params.offer}>
                                Everything
                            </FilterLink>
                        </li>
                        {(Object.keys(OFFER_LABELS) as CatalogOffer[]).map((offer) => (
                            <li key={offer}>
                                <FilterLink
                                    to={href({ offer })}
                                    active={params.offer === offer}
                                    kind={OFFER_WAY[offer]}
                                >
                                    {OFFER_LABELS[offer]}
                                </FilterLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <p className='ml-auto font-sign text-sm text-ink-soft tabular-nums' aria-live='polite'>
                    {list.total === 1 ? '1 model' : `${list.total} models`}
                    {params.q && <> for “{params.q}”</>}
                </p>
            </div>

            <div aria-busy={loading} className={cn('transition-opacity', loading && 'opacity-60')}>
                {list.products.length > 0 ? (
                    <ProductGrid products={list.products} />
                ) : (
                    <EmptyResults clearHref={basePath} searching={Boolean(params.q || params.offer)} />
                )}
            </div>

            <Pagination
                page={list.page}
                pageCount={pageCount}
                href={(page) => `${basePath}${catalogSearch({ ...params, page })}`}
            />
        </div>
    );
}

const OFFER_WAY: Record<CatalogOffer, WayKind> = { free: 'free', paid: 'file', print: 'print' };

function FilterLink({
    to,
    active,
    kind,
    children,
}: {
    to: string;
    active: boolean;
    kind?: WayKind;
    children: React.ReactNode;
}) {
    return (
        <Link
            to={to}
            aria-current={active ? 'true' : undefined}
            preventScrollReset
            className={cn(
                'flex h-10 items-center gap-2 rounded-md border pr-3.5 font-sign text-sm font-semibold transition-colors',
                kind ? 'pl-2' : 'pl-3.5',
                active
                    ? 'border-signal bg-signal-soft text-ink'
                    : 'border-rule-strong bg-panel text-ink-soft hover:border-ink-soft hover:text-ink',
            )}
        >
            {kind && <Pictogram kind={kind} off={!active} />}
            {children}
        </Link>
    );
}

function EmptyResults({ clearHref, searching }: { clearHref: string; searching: boolean }) {
    return (
        <div className='panel flex flex-col items-center gap-3 px-6 py-16 text-center'>
            <SearchX className='size-8 text-ink-faint' aria-hidden />
            <p className='font-sign text-lg font-semibold'>{searching ? 'No models match.' : 'No models here yet.'}</p>
            {searching && (
                <>
                    <p className='text-sm text-ink-soft'>Try fewer or different words, or clear the filters.</p>
                    <Button asChild variant='outline' size='sm'>
                        <Link to={clearHref}>Clear search and filters</Link>
                    </Button>
                </>
            )}
        </div>
    );
}
