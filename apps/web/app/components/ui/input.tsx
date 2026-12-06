import * as React from 'react';
import { cn } from 'cn';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
    return (
        <input
            type={type}
            data-slot='input'
            className={cn(
                'h-10 w-full min-w-0 rounded-md border border-input bg-card px-3 py-1 text-base text-ink transition-[border-color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-ink-soft hover:border-ink-soft disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                'aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_1px_var(--color-destructive)]',
                className,
            )}
            {...props}
        />
    );
}

export { Input };
