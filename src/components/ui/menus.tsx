import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import * as Tooltip from '@radix-ui/react-tooltip';
import { Check, ChevronDown } from 'lucide-react';
import { createContext, forwardRef, useContext, type ButtonHTMLAttributes, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

export const DropdownMenuContent = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 6, collisionPadding = 12, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(
        'z-50 max-h-[min(var(--radix-dropdown-menu-content-available-height),24rem)] min-w-48 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl focus:outline-none',
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = 'DropdownMenuContent';

export const DropdownMenuItem = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.Item>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & { leadingIcon?: ReactNode }
>(({ className, leadingIcon, children, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex min-h-10 cursor-default select-none items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none transition-colors focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
      className,
    )}
    {...props}
  >
    {leadingIcon ? <span aria-hidden="true" className="inline-flex shrink-0 text-muted-foreground">{leadingIcon}</span> : null}
    <span className="min-w-0 flex-1">{children}</span>
  </DropdownMenuPrimitive.Item>
));
DropdownMenuItem.displayName = 'DropdownMenuItem';

export const DropdownMenuCheckboxItem = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem> & { leadingIcon?: ReactNode }
>(({ className, leadingIcon, children, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      'relative flex min-h-10 cursor-default select-none items-center gap-2 rounded-lg py-2 pl-3 pr-9 text-sm outline-none transition-colors focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
      className,
    )}
    {...props}
  >
    {leadingIcon ? <span aria-hidden="true" className="inline-flex shrink-0 text-muted-foreground">{leadingIcon}</span> : null}
    <span className="min-w-0 flex-1">{children}</span>
    <DropdownMenuPrimitive.ItemIndicator className="absolute right-3 inline-flex">
      <Check aria-hidden="true" className="size-4" />
    </DropdownMenuPrimitive.ItemIndicator>
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

export const DropdownMenuRadioItem = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem> & { leadingIcon?: ReactNode }
>(({ className, leadingIcon, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      'relative flex min-h-10 cursor-default select-none items-center gap-2 rounded-lg py-2 pl-3 pr-9 text-sm outline-none transition-colors focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
      className,
    )}
    {...props}
  >
    {leadingIcon ? <span aria-hidden="true" className="inline-flex shrink-0 text-muted-foreground">{leadingIcon}</span> : null}
    <span className="min-w-0 flex-1">{children}</span>
    <DropdownMenuPrimitive.ItemIndicator className="absolute right-3 inline-flex">
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
    </DropdownMenuPrimitive.ItemIndicator>
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';

export const DropdownMenuLabel = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.Label>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn('px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground', className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = 'DropdownMenuLabel';

export const DropdownMenuSeparator = forwardRef<
  ElementRef<typeof DropdownMenuPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />
));
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

export type MenuToggleGroupProps = ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>;
const MenuToggleOrientationContext = createContext<'horizontal' | 'vertical'>('horizontal');

export const MenuToggleGroup = forwardRef<
  ElementRef<typeof ToggleGroupPrimitive.Root>,
  MenuToggleGroupProps
>(({ className, orientation = 'horizontal', ...props }, ref) => (
  <Tooltip.Provider delayDuration={250}>
    <MenuToggleOrientationContext.Provider value={orientation}>
      <ToggleGroupPrimitive.Root
        ref={ref}
        orientation={orientation}
        className={cn(
          'flex gap-1',
          orientation === 'vertical' ? 'flex-col items-stretch' : 'flex-row flex-wrap items-center',
          className,
        )}
        {...props}
      />
    </MenuToggleOrientationContext.Provider>
  </Tooltip.Provider>
));
MenuToggleGroup.displayName = 'MenuToggleGroup';

export type MenuToggleItemProps = ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> & {
  leadingIcon?: ReactNode;
} & (
  | { iconOnly: true; 'aria-label': string }
  | { iconOnly?: false; 'aria-label'?: string }
);

export const MenuToggleItem = forwardRef<
  ElementRef<typeof ToggleGroupPrimitive.Item>,
  MenuToggleItemProps
>(({ className, leadingIcon, iconOnly = false, children, ...props }, ref) => {
  const orientation = useContext(MenuToggleOrientationContext);
  if (iconOnly && !props['aria-label']?.trim()) {
    throw new Error('Icon-only menu choices require a non-empty aria-label.');
  }
  const item = (
    <ToggleGroupPrimitive.Item
      ref={ref}
      aria-label={iconOnly ? props['aria-label'] ?? (typeof children === 'string' ? children : undefined) : props['aria-label']}
      className={cn(
        'inline-flex min-h-10 items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 data-[state=on]:border-border data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-sm aria-checked:border-border aria-checked:bg-card aria-checked:text-foreground aria-checked:shadow-sm disabled:pointer-events-none disabled:opacity-40',
        orientation === 'vertical' ? 'justify-start' : 'justify-center',
        iconOnly && 'min-w-10 justify-center px-2',
        className,
      )}
      {...props}
    >
      {leadingIcon ? <span aria-hidden="true" className="inline-flex shrink-0">{leadingIcon}</span> : null}
      {!iconOnly && <span>{children}</span>}
    </ToggleGroupPrimitive.Item>
  );
  if (!iconOnly) return item;
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{item}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="right" sideOffset={8} className="z-50 rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg">
          {children}
          <Tooltip.Arrow className="fill-popover" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
});
MenuToggleItem.displayName = 'MenuToggleItem';

export { MenuCountIndicator, MenuDotIndicator, MenuNavigation } from './menu-navigation';
export type { MenuCountIndicatorProps, MenuDotIndicatorProps, MenuNavigationItemData, MenuNavigationProps, MenuNavigationSectionProps } from './menu-navigation';

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ selected = false, leadingIcon, trailingIcon, className, children, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cn(
        'inline-flex min-h-9 max-w-full items-center justify-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40',
        selected
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card/60 text-card-foreground hover:bg-muted',
        className,
      )}
      {...props}
    >
      {leadingIcon ? <span aria-hidden="true" className="inline-flex shrink-0">{leadingIcon}</span> : null}
      <span className="min-w-0 truncate">{children}</span>
      {trailingIcon ? <span aria-hidden="true" className="inline-flex shrink-0">{trailingIcon}</span> : null}
    </button>
  ),
);
FilterChip.displayName = 'FilterChip';

export interface FilterOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface DropdownFilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type'> {
  label: string;
  options: FilterOption[];
  selectedValues: string[];
  onSelectedValuesChange: (values: string[]) => void;
  leadingIcon?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Compact selectable filter trigger with a real accessible checkbox menu. */
export function DropdownFilterChip({
  label,
  options,
  selectedValues,
  onSelectedValuesChange,
  leadingIcon,
  open,
  onOpenChange,
  className,
  disabled,
  ...buttonProps
}: DropdownFilterChipProps) {
  const summary = selectedValues.length
    ? `${label} · ${selectedValues.length}`
    : label;
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <FilterChip
          {...buttonProps}
          disabled={disabled}
          selected={selectedValues.length > 0}
          aria-pressed={undefined}
          leadingIcon={leadingIcon}
          trailingIcon={<ChevronDown className="size-4" />}
          className={cn('max-w-64', className)}
        >
          {summary}
        </FilterChip>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" aria-label={`${label} options`}>
        <DropdownMenuLabel>{label}</DropdownMenuLabel>
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.value}
            checked={selectedValues.includes(option.value)}
            disabled={option.disabled}
            leadingIcon={option.icon}
            onSelect={(event) => event.preventDefault()}
            onCheckedChange={(checked) => {
              onSelectedValuesChange(
                checked
                  ? [...selectedValues, option.value]
                  : selectedValues.filter((value) => value !== option.value),
              );
            }}
          >
            {option.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
