import { forwardRef, useId, useState, type ReactNode } from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '../../lib/utils';
import { FIELD_RADIUS, type FieldSize } from './field-size';

export interface SliderFieldProps extends Omit<SliderPrimitive.SliderProps, 'value' | 'defaultValue' | 'onValueChange'> {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  size?: FieldSize;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  containerClassName?: string;
}

/** Single-value Radix slider with a persistent accessible field label. */
export const SliderField = forwardRef<HTMLSpanElement, SliderFieldProps>(
  ({
    label,
    value,
    defaultValue,
    onValueChange,
    size = 'md',
    helperText,
    error,
    invalid = false,
    containerClassName,
    className,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    id,
    'aria-describedby': describedBy,
    'aria-invalid': ariaInvalid,
    ...props
  }, ref) => {
    const generatedId = useId();
    const sliderId = id ?? generatedId;
    const labelId = `${sliderId}-label`;
    const helperId = `${sliderId}-helper`;
    const errorId = `${sliderId}-error`;
    const [internalValue, setInternalValue] = useState(defaultValue ?? min);
    const currentValue = value ?? internalValue;
    const isInvalid = invalid || Boolean(error);
    const descriptions = [describedBy, helperText ? helperId : undefined, error ? errorId : undefined]
      .filter(Boolean)
      .join(' ');
    const dimensions = {
      sm: { track: 'h-1', thumb: 'size-4' },
      md: { track: 'h-1.5', thumb: 'size-5' },
      lg: { track: 'h-2', thumb: 'size-6' },
    }[size];

    return (
      <div className={cn('w-full space-y-2', containerClassName)}>
        <div className={cn('relative w-full border bg-card/50 px-4 pb-4 pt-7', FIELD_RADIUS, isInvalid ? 'border-destructive' : 'border-input', disabled && 'opacity-60')}>
          <div id={labelId} className="absolute left-4 top-2 text-xs font-medium text-muted-foreground">{label}</div>
          <SliderPrimitive.Root
            ref={ref}
            id={sliderId}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            value={[currentValue]}
            onValueChange={(nextValues) => {
              const nextValue = nextValues[0] ?? min;
              if (value === undefined) setInternalValue(nextValue);
              onValueChange?.(nextValue);
            }}
            className={cn('relative flex w-full touch-none select-none items-center', disabled && 'cursor-not-allowed', className)}
            {...props}
          >
            <SliderPrimitive.Track className={cn('relative w-full grow overflow-hidden rounded-full bg-muted', dimensions.track)}>
              <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
            </SliderPrimitive.Track>
            <SliderPrimitive.Thumb
              aria-labelledby={labelId}
              aria-describedby={descriptions || undefined}
              aria-invalid={isInvalid || ariaInvalid || undefined}
              aria-valuetext={String(currentValue)}
              className={cn('block shrink-0 rounded-full border border-primary bg-background shadow-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 disabled:cursor-not-allowed', dimensions.thumb)}
            />
          </SliderPrimitive.Root>
        </div>
        {helperText ? <p id={helperId} className="text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
        {error ? <p id={errorId} className="text-xs leading-relaxed text-destructive">{error}</p> : null}
      </div>
    );
  },
);
SliderField.displayName = 'SliderField';
