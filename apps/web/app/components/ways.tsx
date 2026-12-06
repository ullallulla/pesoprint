import { cn } from 'cn';
import { Download, FileBox, Printer, type LucideIcon } from 'lucide-react';

export type WayKind = 'free' | 'file' | 'print';

/** The three ways to get a model, as signs: one pictogram and name each, used everywhere the same way. */
export const WAYS: Record<WayKind, { icon: LucideIcon; name: string }> = {
    free: { icon: Download, name: 'Free file' },
    file: { icon: FileBox, name: 'File to buy' },
    print: { icon: Printer, name: 'Print' },
};

/** A way's pictogram tile. `off` greys it out for a way the model doesn't offer. Decorative: name it in text. */
export function Pictogram({ kind, off = false, className }: { kind: WayKind; off?: boolean; className?: string }) {
    const Icon = WAYS[kind].icon;
    return (
        <span aria-hidden data-off={off ? '' : undefined} className={cn('pictogram size-6', className)}>
            <Icon className='size-[60%]' strokeWidth={2.25} />
        </span>
    );
}
