import { cn } from 'cn';

/** Geometric isometric cube mark representing Pesoprint's 3D models and physical prints. */
export function BrandMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox='0 0 28 28'
            fill='none'
            aria-hidden
            className={cn('size-7 shrink-0 text-primary dark:text-accent-ink', className)}
        >
            <path
                d='M14 2.5 24 8.25v11.5L14 25.5 4 19.75V8.25L14 2.5Z'
                fill='currentColor'
                fillOpacity='0.14'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinejoin='round'
            />
            <path
                d='M4.6 8.6 14 14l9.4-5.4M14 14v11.2'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <path d='M14 2.5 24 8.25 14 14 4 8.25 14 2.5Z' fill='currentColor' fillOpacity='0.22' />
        </svg>
    );
}
