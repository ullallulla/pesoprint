import { data, Link } from 'react-router';

import { Breadcrumbs, type Crumb } from '~/components/catalog/breadcrumbs';
import { CatalogBrowser } from '~/components/catalog/catalog-browser';
import { catalogSearch, parseCatalogParams } from '~/lib/catalog-params';
import { getCategoryTree, listProducts } from '~/lib/catalog.server';
import { pageMeta } from '~/lib/seo';
import { absoluteUrl } from '~/lib/site.server';
import { cn } from '~/lib/utils';

import type { Route } from './+types/category';

export async function loader({ request, params: { slug } }: Route.LoaderArgs) {
    const tree = await getCategoryTree();
    const parent =
        tree.find((c) => c.slug === slug) ?? tree.find((c) => c.children.some((child) => child.slug === slug));
    if (!parent) {
        throw data(null, { status: 404 });
    }
    const isTopLevel = parent.slug === slug;
    const category = isTopLevel ? parent : parent.children.find((child) => child.slug === slug)!;

    const params = parseCatalogParams(new URL(request.url).searchParams);
    const list = await listProducts({ ...params, category: slug });
    // A page past the end (old link, edited URL) is a 404, not an empty listing.
    if (params.page > 1 && list.products.length === 0) {
        throw data(null, { status: 404 });
    }

    return {
        category: { slug: category.slug, name: category.name, description: category.description },
        parent: isTopLevel ? null : { slug: parent.slug, name: parent.name },
        // Top-level categories show their subcategories; subcategories show their siblings.
        subcategories: parent.children.filter((child) => child.productCount > 0),
        parentSlug: parent.slug,
        list,
        params,
        url: absoluteUrl(`/categories/${slug}${catalogSearch({ page: params.page })}`),
        filtered: Boolean(params.q || params.offer || params.sort),
    };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
    loaderData
        ? pageMeta({
              title: loaderData.category.name,
              description:
                  loaderData.category.description ??
                  `${loaderData.category.name}: 3D models to download or order printed.`,
              url: loaderData.url,
              noindex: loaderData.filtered,
          })
        : [];

export default function Category({ loaderData }: Route.ComponentProps) {
    const { category, parent, subcategories, parentSlug, list, params } = loaderData;
    const crumbs: Crumb[] = [
        { label: 'Home', to: '/' },
        { label: 'Models', to: '/models' },
        ...(parent ? [{ label: parent.name, to: `/categories/${parent.slug}` }] : []),
        { label: category.name },
    ];

    return (
        <main className='mx-auto flex w-full max-w-6xl flex-1 flex-col gap-7 px-4 py-10 sm:px-6'>
            <div className='flex flex-col gap-2.5'>
                <Breadcrumbs items={crumbs} />
                <h1 className='text-3xl font-bold tracking-[-0.025em] sm:text-4xl'>{category.name}</h1>
                {category.description && <p className='max-w-2xl text-muted-foreground'>{category.description}</p>}
            </div>

            {subcategories.length > 0 && (
                <nav aria-label={`Categories in ${parent?.name ?? category.name}`}>
                    <ul className='flex flex-wrap gap-2'>
                        <li>
                            <Link
                                to={`/categories/${parentSlug}`}
                                className={cn(
                                    'inline-flex h-8.5 items-center rounded-lg border px-3 text-sm font-medium transition-colors',
                                    category.slug === parentSlug
                                        ? 'border-primary/40 bg-secondary text-foreground'
                                        : 'border-transparent text-muted-foreground hover:bg-accent hover:text-foreground',
                                )}
                            >
                                All {parent?.name ?? category.name}
                            </Link>
                        </li>
                        {subcategories.map((sub) => (
                            <li key={sub.slug}>
                                <Link
                                    to={`/categories/${sub.slug}`}
                                    aria-current={sub.slug === category.slug ? 'page' : undefined}
                                    className={cn(
                                        'inline-flex h-8.5 items-center rounded-lg border px-3 text-sm font-medium transition-colors',
                                        sub.slug === category.slug
                                            ? 'border-primary/40 bg-secondary text-foreground'
                                            : 'border-transparent text-muted-foreground hover:bg-accent hover:text-foreground',
                                    )}
                                >
                                    {sub.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}

            <CatalogBrowser list={list} params={params} basePath={`/categories/${category.slug}`} />
        </main>
    );
}
