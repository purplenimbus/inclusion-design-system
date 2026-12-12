import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerClose = DialogPrimitive.Close;

export interface DrawerContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Width on larger screens. Phones always get the full screen. */
  width?: 'sm' | 'md' | 'lg';
  /** Dim the page behind. Off keeps the page usable-looking beside a chat. */
  overlay?: boolean;
}

const widths = { sm: 'sm:max-w-sm', md: 'sm:max-w-md', lg: 'sm:max-w-xl' };

/**
 * A panel that slides in from the right: full screen on phones, a side sheet from `sm` up.
 * Built on Radix Dialog, so focus is trapped inside, Esc closes it and focus returns to
 * whatever opened it.
 */
export const DrawerContent = forwardRef<ElementRef<typeof DialogPrimitive.Content>, DrawerContentProps>(
  ({ className, children, width = 'md', overlay = true, ...props }, ref) => (
    <DialogPrimitive.Portal>
      {overlay && (
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none" />
      )}
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col bg-background shadow-2xl outline-none sm:border-l sm:border-border',
          'data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right duration-200 motion-reduce:animate-none',
          widths[width],
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  ),
);
DrawerContent.displayName = 'DrawerContent';

export interface DrawerHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Shown before the title: a logo or avatar. */
  leading?: ReactNode;
  closeLabel?: string;
}

/** Title row with a named close button. The title and description label the drawer for screen readers. */
export function DrawerHeader({ title, description, leading, closeLabel = 'Close', className, children, ...props }: DrawerHeaderProps) {
  return (
    <div className={cn('flex items-center gap-3 border-b border-border px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]', className)} {...props}>
      {leading}
      <div className="min-w-0 flex-1">
        <DialogPrimitive.Title className="truncate font-medium">{title}</DialogPrimitive.Title>
        {description ? (
          <DialogPrimitive.Description className="truncate text-xs text-muted-foreground">{description}</DialogPrimitive.Description>
        ) : (
          <DialogPrimitive.Description className="sr-only">{typeof title === 'string' ? title : 'Panel'}</DialogPrimitive.Description>
        )}
      </div>
      {children}
      <DialogPrimitive.Close
        aria-label={closeLabel}
        className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-5" aria-hidden="true" />
      </DialogPrimitive.Close>
    </div>
  );
}

export function DrawerBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('min-h-0 flex-1 overflow-y-auto', className)} {...props} />;
}

export function DrawerFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('border-t border-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]', className)} {...props} />;
}
