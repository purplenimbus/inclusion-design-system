import { forwardRef, useId, useState, type ReactNode } from 'react';
import { OTPInput as OTPInputPrimitive, REGEXP_ONLY_DIGITS, type OTPInputProps } from 'input-otp';
import { cn } from '../../lib/utils';
import { FIELD_RADIUS, type FieldSize } from './field-size';

export interface OTPCodeInputProps extends Omit<OTPInputProps, 'render' | 'children' | 'maxLength' | 'value' | 'onChange' | 'defaultValue' | 'size'> {
  label: string;
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: FieldSize;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  containerClassName?: string;
}

/** Accessible digit entry built on input-otp for typing, paste, autofill, and key navigation. */
export const OTPCodeInput = forwardRef<HTMLInputElement, OTPCodeInputProps>(
  ({
    label,
    length = 6,
    value,
    defaultValue = '',
    onValueChange,
    size = 'md',
    helperText,
    error,
    invalid = false,
    containerClassName,
    className,
    id,
    disabled = false,
    required,
    autoComplete = 'one-time-code',
    inputMode = 'numeric',
    pattern = REGEXP_ONLY_DIGITS,
    'aria-describedby': describedBy,
    'aria-invalid': ariaInvalid,
    ...props
  }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const labelId = `${inputId}-label`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;
    const [localValue, setLocalValue] = useState(defaultValue);
    const currentValue = value ?? localValue;
    const isInvalid = invalid || Boolean(error);
    const descriptions = [describedBy, helperText ? helperId : undefined, error ? errorId : undefined]
      .filter(Boolean)
      .join(' ');
    const slotSizes = {
      sm: { cell: 'max-w-10 text-base', gap: 'gap-2' },
      md: { cell: 'max-w-12 text-lg', gap: 'gap-2' },
      lg: { cell: 'max-w-14 text-xl', gap: 'gap-2' },
    }[size];

    return (
      <div className={cn('w-full min-w-0 space-y-2', containerClassName)}>
        <div className={cn('relative w-full min-w-0 border bg-card/50 px-4 pb-3 pt-7', FIELD_RADIUS, isInvalid ? 'border-destructive' : 'border-input', disabled && 'opacity-60')}>
          <label id={labelId} htmlFor={inputId} className="absolute left-4 top-2 text-xs font-medium text-muted-foreground">{label}</label>
          <OTPInputPrimitive
            ref={ref}
            id={inputId}
            maxLength={length}
            value={currentValue}
            onChange={(nextValue) => {
              if (value === undefined) setLocalValue(nextValue);
              onValueChange?.(nextValue);
            }}
            disabled={disabled}
            required={required}
            autoComplete={autoComplete}
            inputMode={inputMode}
            pattern={pattern}
            aria-labelledby={labelId}
            aria-describedby={descriptions || undefined}
            aria-invalid={isInvalid || ariaInvalid || undefined}
            className={cn('disabled:cursor-not-allowed', className)}
            containerClassName={cn('flex w-full min-w-0 items-center', slotSizes.gap)}
            {...props}
            render={({ slots, isFocused }) => (
              <div aria-hidden="true" className={cn('flex w-full min-w-0 items-center', slotSizes.gap, isFocused && [FIELD_RADIUS, 'outline-2 outline-ring outline-offset-4'])}>
                {slots.map((slot, index) => (
                  <span
                    key={`${inputId}-${index}`}
                    className={cn(
                      'flex aspect-square min-w-0 max-w-full flex-1 items-center justify-center border bg-card text-center font-mono text-foreground',
                      FIELD_RADIUS,
                      slotSizes.cell,
                      slot.isActive && 'border-ring outline-2 outline-ring outline-offset-2',
                      isInvalid ? 'border-destructive' : 'border-input',
                      disabled && 'opacity-50',
                    )}
                  >
                    {slot.char}
                  </span>
                ))}
              </div>
            )}
          />
        </div>
        {helperText ? <p id={helperId} className="text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
        {error ? <p id={errorId} className="text-xs leading-relaxed text-destructive">{error}</p> : null}
      </div>
    );
  },
);
OTPCodeInput.displayName = 'OTPCodeInput';
