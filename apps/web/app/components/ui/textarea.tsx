import * as React from 'react';
import { cn } from 'cn';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
    return (
        <textarea
            data-slot='textarea'
            className={cn(
                'flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-card px-3 py-2 text-base text-ink transition-[border-color,box-shadow] placeholder:text-ink-soft hover:border-ink-soft disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_1px_var(--color-destructive)] md:text-sm',
                className,
            )}
            {...props}
        />
    );
}

export { Textarea };
