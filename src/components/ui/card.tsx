import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends HTMLAttributes<HTMLElement> {}

/** Noninteractive semantic article surface for self-contained information. */
export const Card = forwardRef<HTMLElement, CardProps>(
  ({ className, ...props }, ref) => (
    <article
      ref={ref}
      className={cn('min-w-0 overflow-hidden rounded-2xl border bg-card/50 text-card-foreground shadow-sm', className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('space-y-2 p-5 pb-0', className)} {...props} />
  ),
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-lg font-semibold leading-snug tracking-tight', className)} {...props} />
  ),
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm leading-relaxed text-muted-foreground', className)} {...props} />
  ),
);
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-5', className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-wrap items-center gap-3 p-5 pt-0', className)} {...props} />
  ),
);
CardFooter.displayName = 'CardFooter';

export type CardOrientation = 'landscape' | 'portrait';

export interface ImageCardProps extends HTMLAttributes<HTMLElement> {
  src: string;
  alt: string;
  orientation?: CardOrientation;
  imageClassName?: string;
  contentClassName?: string;
}

/** Article surface with a proportioned, cover-cropped image and custom content. */
export const ImageCard = forwardRef<HTMLElement, ImageCardProps>(
  (
    {
      src,
      alt,
      orientation = 'landscape',
      imageClassName,
      contentClassName,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <article
      ref={ref}
      className={cn('min-w-0 overflow-hidden rounded-2xl border bg-card/50 text-card-foreground shadow-sm', className)}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        className={cn('block w-full object-cover', imageClassName)}
        style={{ aspectRatio: orientation === 'portrait' ? '3 / 4' : '16 / 9' }}
      />
      <div className={cn('space-y-4 p-5', contentClassName)}>{children}</div>
    </article>
  ),
);
ImageCard.displayName = 'ImageCard';
