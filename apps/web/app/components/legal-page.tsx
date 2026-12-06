import ReactMarkdown, { type Components } from 'react-markdown';
import { Link } from 'react-router';

/** `## Cookies {#cookies}` → the heading "Cookies" with id="cookies", so pages can link to a section. */
export function splitHeadingId(text: string): { text: string; id?: string } {
    const match = /^(.*?)\s*\{#([\w-]+)\}$/.exec(text);
    return match ? { text: match[1]!, id: match[2] } : { text };
}

function heading(Tag: 'h2' | 'h3', className: string): Components['h2'] {
    return function Heading({ children }) {
        if (typeof children === 'string') {
            const { text, id } = splitHeadingId(children);
            return (
                <Tag id={id} className={className}>
                    {text}
                </Tag>
            );
        }
        return <Tag className={className}>{children}</Tag>;
    };
}

const linkClass = 'font-medium text-accent-ink underline underline-offset-4';

const components: Components = {
    // The page title is the h1; sections in the text start at h2.
    h1: heading('h2', 'mt-10 scroll-mt-24 text-2xl font-bold tracking-[-0.015em] text-foreground'),
    h2: heading('h2', 'mt-10 scroll-mt-24 text-2xl font-bold tracking-[-0.015em] text-foreground'),
    h3: heading('h3', 'mt-7 scroll-mt-24 text-lg font-semibold text-foreground'),
    p: ({ children }) => <p className='mt-4 max-w-[68ch] leading-relaxed'>{children}</p>,
    ul: ({ children }) => <ul className='mt-4 max-w-[68ch] list-disc space-y-2 pl-6'>{children}</ul>,
    ol: ({ children }) => <ol className='mt-4 max-w-[68ch] list-decimal space-y-2 pl-6'>{children}</ol>,
    strong: ({ children }) => <strong className='font-semibold text-foreground'>{children}</strong>,
    code: ({ children }) => (
        <code className='rounded bg-muted px-1.5 py-0.5 font-mono text-[0.8125rem]'>{children}</code>
    ),
    a: ({ href = '', children }) =>
        href.startsWith('/') ? (
            <Link to={href} className={linkClass}>
                {children}
            </Link>
        ) : (
            <a href={href} className={linkClass} rel='noopener noreferrer'>
                {children}
            </a>
        ),
};

/** A legal text (terms, privacy policy), written in Markdown. */
export function LegalPage({ title, children }: { title: string; children: string }) {
    return (
        <main className='mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 md:py-16'>
            <h1 className='text-3xl font-bold tracking-[-0.025em] sm:text-4xl'>{title}</h1>
            <div className='mt-5 text-muted-foreground'>
                <ReactMarkdown components={components}>{children}</ReactMarkdown>
            </div>
        </main>
    );
}
