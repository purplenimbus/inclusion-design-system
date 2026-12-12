import { forwardRef, useId, useState, type ChangeEvent, type ChangeEventHandler, type FocusEventHandler, type ForwardedRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group';
import { FIELD_RADIUS, type FieldSize } from './field-size';

export type { FieldSize } from './field-size';
type FloatingInputType = 'text' | 'email' | 'password';
type NativeInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue'>;

interface FieldPresentationProps {
  label: string;
  size?: FieldSize;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  containerClassName?: string;
}

interface FloatingInputProps extends NativeInputProps, FieldPresentationProps {
  type: FloatingInputType | 'number';
  value?: string | number;
  defaultValue?: string | number;
  leadingAdornment?: ReactNode;
  forceFloatingLabel?: boolean;
}

function hasInputValue(value: string | number | undefined): boolean {
  return value !== undefined && String(value).length > 0;
}

function FieldInputBase({
  label,
  size = 'md',
  helperText,
  error,
  invalid = false,
  containerClassName,
  className,
  type,
  id,
  value,
  defaultValue,
  placeholder,
  leadingAdornment,
  forceFloatingLabel = false,
  onChange,
  onFocus,
  onBlur,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...inputProps
}: FloatingInputProps, ref: ForwardedRef<HTMLInputElement>) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = `${fieldId}-helper`;
  const errorId = `${fieldId}-error`;
  const [focused, setFocused] = useState(false);
  const [uncontrolledHasValue, setUncontrolledHasValue] = useState(() => hasInputValue(value ?? defaultValue));
  const [badInput, setBadInput] = useState(false);
  const filled = value === undefined ? uncontrolledHasValue : hasInputValue(value);
  const floats = focused || filled || badInput || Boolean(placeholder?.trim()) || forceFloatingLabel;
  const showError = Boolean(error) || invalid;
  const describedByValue = [
    describedBy,
    helperText ? helperId : undefined,
    error ? errorId : undefined,
  ].filter(Boolean).join(' ');
  const sizes: Record<FieldSize, { input: string; label: string; floatedInput: string; floatedLabel: string; adornment: string }> = {
    sm: { input: 'h-12 text-sm', label: 'text-sm', floatedInput: 'pt-5 pb-1', floatedLabel: 'top-1', adornment: 'top-7' },
    md: { input: 'h-14 text-base', label: 'text-base', floatedInput: 'pt-6 pb-1', floatedLabel: 'top-1', adornment: 'top-9' },
    lg: { input: 'h-16 text-lg', label: 'text-lg', floatedInput: 'pt-7 pb-1', floatedLabel: 'top-1.5', adornment: 'top-10' },
  };
  const sizeClasses = sizes[size];

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setUncontrolledHasValue(event.currentTarget.value.length > 0);
    setBadInput(event.currentTarget.validity.badInput);
    onChange?.(event);
  };
  const handleFocus: FocusEventHandler<HTMLInputElement> = (event) => {
    setFocused(true);
    const nativeBadInput = event.currentTarget.validity.badInput;
    setBadInput((current) => current || nativeBadInput);
    onFocus?.(event);
  };
  const handleBlur: FocusEventHandler<HTMLInputElement> = (event) => {
    setFocused(false);
    const nativeBadInput = event.currentTarget.validity.badInput;
    setBadInput((current) => current || nativeBadInput);
    onBlur?.(event);
  };

  return (
    <div className={cn('w-full', containerClassName)}>
      <div className="relative">
        {leadingAdornment ? (
          <span aria-hidden="true" className={cn('absolute left-3 z-10 -translate-y-1/2 font-medium text-muted-foreground', sizeClasses.label, floats ? sizeClasses.adornment : 'top-1/2')}>
            {leadingAdornment}
          </span>
        ) : null}
        <input
          ref={ref}
          id={fieldId}
          type={type}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder ?? ' '}
          aria-describedby={describedByValue || undefined}
          aria-invalid={showError || badInput || ariaInvalid || undefined}
          className={cn(
            'peer block w-full border bg-card/50 px-4 text-foreground placeholder:text-muted-foreground/60 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            FIELD_RADIUS,
            sizeClasses.input,
            floats ? sizeClasses.floatedInput : 'py-2',
            leadingAdornment && 'pl-20',
            showError ? 'border-destructive' : 'border-input',
            className,
          )}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...inputProps}
        />
        <label
          htmlFor={fieldId}
          className={cn(
            'pointer-events-none absolute left-3 z-10 -translate-y-1/2 text-muted-foreground transition-all duration-150 motion-reduce:transition-none',
            sizeClasses.label,
            floats ? `${sizeClasses.floatedLabel} translate-y-0 text-xs` : 'top-1/2',
            leadingAdornment && !floats && 'left-20',
          )}
        >
          {label}
        </label>
      </div>
      {helperText ? <p id={helperId} className="mt-2 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
      {error ? <p id={errorId} className="mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
    </div>
  );
}

const ForwardedFieldInput = forwardRef<HTMLInputElement, FloatingInputProps>(FieldInputBase);
ForwardedFieldInput.displayName = 'ForwardedFieldInput';

export interface InputProps extends NativeInputProps, FieldPresentationProps {
  type?: FloatingInputType;
  value?: string | number;
  defaultValue?: string | number;
}

/** Basic text, email, and password field with a persistent floating label. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ type = 'text', ...props }, ref) => <ForwardedFieldInput ref={ref} type={type} {...props} />,
);
Input.displayName = 'Input';

export interface NumberInputProps extends Omit<InputProps, 'type'> {}

/** Native numeric field. Its change event retains the browser's string value, including an empty string. */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  (props, ref) => <ForwardedFieldInput ref={ref} type="number" {...props} />,
);
NumberInput.displayName = 'NumberInput';

export interface CurrencyInputProps extends Omit<InputProps, 'type' | 'value' | 'defaultValue' | 'onChange' | 'onBlur'> {
  currencyCode: string;
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
}

const decimalAmount = /^-?\d+(?:\.\d+)?$/;

/** Editable decimal string with a fixed code segment; value text is never reformatted or numerically rounded. */
export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({
    currencyCode,
    value,
    defaultValue = '',
    onChange,
    onBlur,
    helperText,
    error,
    invalid,
    className,
    ...props
  }, ref) => {
    const [localValue, setLocalValue] = useState(defaultValue);
    const [blurred, setBlurred] = useState(false);
    const currentValue = value === undefined ? localValue : value;
    const isValidDecimal = currentValue === '' || decimalAmount.test(currentValue);
    const formatError = blurred && !isValidDecimal
      ? `Enter a decimal amount in ${currencyCode} without grouping separators.`
      : undefined;
    const currencyError = error ?? formatError;
    const currencyHelper = helperText ?? `Currency: ${currencyCode}. Enter a decimal string; fractional digits are preserved.`;
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) setLocalValue(event.currentTarget.value);
      onChange?.(event);
    };
    const handleBlur: FocusEventHandler<HTMLInputElement> = (event) => {
      setBlurred(true);
      onBlur?.(event);
    };

    const { label, size, containerClassName, id, disabled, required, name, form, ...inputProps } = props;
    return (
      <InputGroup
        id={id}
        label={label}
        size={size}
        className={containerClassName}
        helperText={currencyHelper}
        error={currencyError}
        invalid={invalid || !isValidDecimal}
        disabled={disabled}
      >
        <InputGroupAddon aria-label={`Currency ${currencyCode}`}>{currencyCode}</InputGroupAddon>
        <InputGroupInput
          ref={ref}
          {...inputProps}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={currentValue}
          onChange={handleChange}
          onBlur={handleBlur}
          required={required}
          name={name}
          form={form}
          forceFloatingLabel
          className={cn('px-3', className)}
        />
      </InputGroup>
    );
  },
);
CurrencyInput.displayName = 'CurrencyInput';
