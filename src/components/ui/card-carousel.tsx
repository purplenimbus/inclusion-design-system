import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from 'react';
import { Button } from './button';
import { cn } from '../../lib/utils';

export interface CardCarouselItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface CardCarouselProps {
  items: CardCarouselItem[];
  label: string;
  className?: string;
  emptyMessage?: string;
}

/** One-slide-at-a-time carousel; navigation stops at either end. */
export function CardCarousel({
  items,
  label,
  className,
  emptyMessage = 'There are no cards to show.',
}: CardCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ identifier: number; x: number; y: number } | null>(null);
  const count = items.length;
  const safeIndex = count === 0 ? -1 : Math.min(Math.max(activeIndex, 0), count - 1);
  const activeItem = safeIndex < 0 ? undefined : items[safeIndex];

  useEffect(() => {
    setActiveIndex((current) => (count === 0 ? 0 : Math.min(Math.max(current, 0), count - 1)));
  }, [count]);

  const goTo = (index: number) => {
    if (count > 0) setActiveIndex(Math.min(Math.max(index, 0), count - 1));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.isContentEditable || target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const focusable = target.closest('button, a, [role="button"], [tabindex]:not([tabindex="-1"])');
    if (focusable && focusable !== event.currentTarget && !focusable.closest('[data-carousel-control]')) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(safeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(safeIndex + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(count - 1);
    }
  };
  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const target = event.target;
    if (target instanceof Element && target.closest('input, select, textarea, [contenteditable]:not([contenteditable="false"]), a, button, [role="button"]')) {
      touchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStart.current = touch ? { identifier: touch.identifier, x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    if (!start) return;
    if (event.touches.length !== 0) {
      touchStart.current = null;
      return;
    }
    const touch = Array.from(event.changedTouches).find((changedTouch) => changedTouch.identifier === start.identifier);
    touchStart.current = null;
    if (!touch) return;
    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) >= 48 && Math.abs(distanceX) > Math.abs(distanceY)) {
      goTo(safeIndex + (distanceX < 0 ? 1 : -1));
    }
  };
  const onTouchCancel = () => {
    touchStart.current = null;
  };

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
      className={cn('min-w-0 space-y-4 rounded-2xl border bg-card/30 p-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 sm:p-5', className)}
    >
      {activeItem ? (
        <div
          key={activeItem.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${safeIndex + 1} of ${count}: ${activeItem.label}`}
          className="min-w-0"
          data-testid={`carousel-slide-${activeItem.id}`}
        >
          {activeItem.content}
        </div>
      ) : (
        <div role="status" className="rounded-2xl border bg-card/50 px-5 py-10 text-center text-sm text-muted-foreground">
          {emptyMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="glass"
            onClick={() => goTo(safeIndex - 1)}
            disabled={safeIndex <= 0}
            aria-label="Previous card"
            data-carousel-control
            data-testid="button-carousel-previous"
          >
            Previous
          </Button>
          <Button
            variant="glass"
            onClick={() => goTo(safeIndex + 1)}
            disabled={safeIndex < 0 || safeIndex >= count - 1}
            aria-label="Next card"
            data-carousel-control
            data-testid="button-carousel-next"
          >
            Next
          </Button>
        </div>
        <p aria-live="polite" aria-atomic="true" className="text-sm font-medium text-muted-foreground" data-testid="text-carousel-position">
          {safeIndex < 0 ? `0 of ${count}` : `${safeIndex + 1} of ${count}`}
        </p>
        {count > 0 ? (
          <div role="group" aria-label="Choose a card" className="flex items-center gap-2">
            {items.map((item, index) => (
              <Button
                key={item.id}
                variant="subtle"
                className="h-8 w-8 shrink-0 rounded-full border-0 bg-transparent p-0 shadow-none hover:bg-muted"
                onClick={() => goTo(index)}
                aria-label={`Show card ${index + 1}: ${item.label}`}
                aria-current={index === safeIndex ? 'step' : undefined}
                data-carousel-control
                data-testid={`button-carousel-position-${item.id}`}
              >
                <span
                  aria-hidden="true"
                  className={cn('h-2.5 w-2.5 rounded-full', index === safeIndex ? 'bg-primary' : 'bg-muted-foreground/50')}
                />
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
