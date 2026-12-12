import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ChangeEventHandler,
  type FocusEventHandler,
  type ForwardedRef,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type ButtonHTMLAttributes,
} from 'react';
import { cn } from '../../lib/utils';
import { FIELD_RADIUS, type FieldSize } from './field-size';

interface InputGroupContextValue {
  id: string;
  label: string;
  size: FieldSize;
  disabled: boolean;
  invalid: boolean;
  helperId: string;
  errorId: string;
  describedBy?: string;
}

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

function useInputGroupContext(componentName: string): InputGroupContextValue {
  const context = useContext(InputGroupContext);
  if (!context) throw new Error(`${componentName} must be used inside InputGroup.`);
  return context;
}

const segmentHeights: Record<FieldSize, string> = {
  sm: 'h-12',
  md: 'h-14',
  lg: 'h-16',
};

const segmentText: Record<FieldSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export interface InputGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: string;
  size?: FieldSize;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  children: ReactNode;
}

/** One continuous, flush frame for related editable and native controls. */
export function InputGroup({
  label,
  size = 'md',
  helperText,
  error,
  invalid = false,
  disabled = false,
  id,
  className,
  children,
  ...props
}: InputGroupProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = [props['aria-describedby'], helperText ? helperId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ') || undefined;
  const hasError = Boolean(error) || invalid;
  const context: InputGroupContextValue = {
    id: inputId,
    label,
    size,
    disabled,
    invalid: hasError,
    helperId,
    errorId,
    describedBy,
  };

  return (
    <InputGroupContext.Provider value={context}>
      <div className={cn('w-full min-w-0', className)} {...props}>
        <div
          data-disabled={disabled || undefined}
          className={cn(
            'flex w-full min-w-0 overflow-hidden border bg-card/50 divide-x divide-input transition-colors motion-reduce:transition-none focus-within:outline-2 focus-within:outline-ring focus-within:outline-offset-2',
            FIELD_RADIUS,
            hasError ? 'border-destructive' : 'border-input',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        >
          {children}
        </div>
        {helperText ? <p id={helperId} className="mt-2 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
        {error ? <p id={errorId} className="mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
      </div>
    </InputGroupContext.Provider>
  );
}

export interface InputGroupInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'size' | 'value' | 'defaultValue'> {
  value?: string | number;
  defaultValue?: string | number;
  forceFloatingLabel?: boolean;
}

/** Editable input segment with the same persistent floating-label behavior as Input. */
export const InputGroupInput = forwardRef<HTMLInputElement, InputGroupInputProps>(
  function InputGroupInput({
    value,
    defaultValue,
    placeholder,
    className,
    disabled,
    onChange,
    onFocus,
    onBlur,
    forceFloatingLabel = false,
    'aria-describedby': describedBy,
    'aria-invalid': ariaInvalid,
    ...props
  }: InputGroupInputProps, ref: ForwardedRef<HTMLInputElement>) {
    const group = useInputGroupContext('InputGroupInput');
    const [focused, setFocused] = useState(false);
    const [uncontrolledHasValue, setUncontrolledHasValue] = useState(
      () => (value ?? defaultValue) !== undefined && String(value ?? defaultValue).length > 0,
    );
    const [badInput, setBadInput] = useState(false);
    const filled = value === undefined ? uncontrolledHasValue : String(value).length > 0;
    const floats = focused || filled || badInput || Boolean(placeholder?.trim()) || forceFloatingLabel;
    const fieldId = group.id;
    const size = group.size;
    const sizes: Record<FieldSize, { input: string; label: string; floatedInput: string; floatedLabel: string }> = {
      sm: { input: 'h-12 text-sm', label: 'text-sm', floatedInput: 'pt-5 pb-1', floatedLabel: 'top-1' },
      md: { input: 'h-14 text-base', label: 'text-base', floatedInput: 'pt-6 pb-1', floatedLabel: 'top-1' },
      lg: { input: 'h-16 text-lg', label: 'text-lg', floatedInput: 'pt-7 pb-1', floatedLabel: 'top-1.5' },
    };
    const sizeClasses = sizes[size];
    const inputDisabled = disabled || group.disabled;
    const inputDescribedBy = [describedBy, group.describedBy].filter(Boolean).join(' ') || undefined;
    const showError = group.invalid || ariaInvalid === true || ariaInvalid === 'true';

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
      <div className="relative min-w-0 flex-1">
        <input
          ref={ref}
          id={fieldId}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder ?? ' '}
          disabled={inputDisabled}
          aria-describedby={inputDescribedBy}
          aria-invalid={showError || badInput || undefined}
          className={cn(
            'peer block w-full min-w-0 border-0 bg-transparent px-3 text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70',
            sizeClasses.input,
            floats ? sizeClasses.floatedInput : 'py-2',
            className,
          )}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        <label
          htmlFor={fieldId}
          className={cn(
            'pointer-events-none absolute left-3 right-3 z-10 max-w-full -translate-y-1/2 truncate text-muted-foreground transition-all duration-150 motion-reduce:transition-none',
            sizeClasses.label,
            floats ? `${sizeClasses.floatedLabel} translate-y-0 text-xs` : 'top-1/2',
          )}
        >
          {group.label}
        </label>
      </div>
    );
  },
);
InputGroupInput.displayName = 'InputGroupInput';

export interface InputGroupAddonProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

/** Static text or decorative icon segment; it shares the group height and dividers. */
export const InputGroupAddon = forwardRef<HTMLSpanElement, InputGroupAddonProps>(
  ({ className, children, ...props }, ref) => {
    const { size, disabled } = useInputGroupContext('InputGroupAddon');
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex shrink-0 items-center justify-center whitespace-nowrap px-3 font-medium text-muted-foreground',
          segmentHeights[size],
          segmentText[size],
          disabled && 'cursor-not-allowed',
          className,
        )}
        {...props}
      >
        {children}
      </span>
    );
  },
);
InputGroupAddon.displayName = 'InputGroupAddon';

export interface InputGroupSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  'aria-label': string;
}

/** Native select segment; keyboard selection and disabled options use browser behavior. */
export const InputGroupSelect = forwardRef<HTMLSelectElement, InputGroupSelectProps>(
  ({ className, disabled, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }, ref) => {
    const group = useInputGroupContext('InputGroupSelect');
    return (
      <select
        ref={ref}
        disabled={disabled || group.disabled}
        aria-describedby={[describedBy, group.describedBy].filter(Boolean).join(' ') || undefined}
        aria-invalid={group.invalid || ariaInvalid === true || ariaInvalid === 'true' || undefined}
        className={cn(
          'min-w-0 max-w-full shrink-0 cursor-pointer border-0 bg-transparent px-3 text-foreground focus-visible:bg-muted focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70',
          segmentHeights[group.size],
          segmentText[group.size],
          className,
        )}
        {...props}
      />
    );
  },
);
InputGroupSelect.displayName = 'InputGroupSelect';

export interface InputGroupButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

/** Purpose-built compact action segment, deliberately separate from the standalone pill Button family. */
export const InputGroupButton = forwardRef<HTMLButtonElement, InputGroupButtonProps>(
  ({ className, disabled, type = 'button', ...props }, ref) => {
    const { size, disabled: groupDisabled } = useInputGroupContext('InputGroupButton');
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || groupDisabled}
        className={cn(
          'inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-muted/60 px-4 font-medium text-foreground transition-colors hover:bg-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:opacity-70',
          segmentHeights[size],
          segmentText[size],
          className,
        )}
        {...props}
      />
    );
  },
);
InputGroupButton.displayName = 'InputGroupButton';
