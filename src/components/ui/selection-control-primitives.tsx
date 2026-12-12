import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEventHandler,
} from 'react';
import { cn } from '../../lib/utils';
import {
  SELECTION_CONTROL_CLASS,
  type NativeSelectionProps,
  type SelectionFieldProps,
} from './selection-control-shared';

export interface CheckboxProps extends NativeSelectionProps, SelectionFieldProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
}

/** Native checkbox with a visible label and associated helper/error copy. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      helperText,
      error,
      invalid = false,
      containerClassName,
      className,
      id,
      checked,
      defaultChecked,
      indeterminate = false,
      disabled,
      onChange,
      'aria-describedby': describedBy,
      'aria-invalid': ariaInvalid,
      ...inputProps
    },
    forwardedRef,
  ) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const helperId = `${fieldId}-helper`;
    const errorId = `${fieldId}-error`;
    const inputRef = useRef<HTMLInputElement>(null);
    const showError = Boolean(error) || invalid;
    const describedByValue = [
      describedBy,
      helperText ? helperId : undefined,
      error ? errorId : undefined,
    ].filter(Boolean).join(' ');

    useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement);
    useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
      onChange?.(event);
      // Browsers clear this property as part of checkbox activation. Reapply
      // the controlled indeterminate prop so its DOM and ARIA states agree.
      if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    };

    return (
      <div className={cn('min-w-0', containerClassName)}>
        <label htmlFor={fieldId} className={cn('flex w-fit cursor-pointer items-start gap-3', disabled && 'cursor-not-allowed opacity-60')}>
          <input
            {...inputProps}
            ref={inputRef}
            id={fieldId}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            aria-describedby={describedByValue || undefined}
            aria-invalid={showError || ariaInvalid || undefined}
            aria-checked={indeterminate ? 'mixed' : undefined}
            onChange={handleChange}
            className={cn(SELECTION_CONTROL_CLASS, 'mt-0.5 rounded-sm', showError && 'outline-destructive', className)}
          />
          <span className="min-w-0 text-sm leading-relaxed text-foreground">{label}</span>
        </label>
        {helperText ? <p id={helperId} className="ml-8 mt-1 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
        {error ? <p id={errorId} className="ml-8 mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
      </div>
    );
  },
);
Checkbox.displayName = 'Checkbox';

export interface RadioProps extends NativeSelectionProps, SelectionFieldProps {
  checked?: boolean;
  defaultChecked?: boolean;
}

/** Native radio control with a visible label and associated helper/error copy. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      helperText,
      error,
      invalid = false,
      containerClassName,
      className,
      id,
      checked,
      defaultChecked,
      disabled,
      onChange,
      'aria-describedby': describedBy,
      'aria-invalid': ariaInvalid,
      ...inputProps
    },
    ref,
  ) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const helperId = `${fieldId}-helper`;
    const errorId = `${fieldId}-error`;
    const showError = Boolean(error) || invalid;
    const describedByValue = [
      describedBy,
      helperText ? helperId : undefined,
      error ? errorId : undefined,
    ].filter(Boolean).join(' ');

    return (
      <div className={cn('min-w-0', containerClassName)}>
        <label htmlFor={fieldId} className={cn('flex w-fit cursor-pointer items-start gap-3', disabled && 'cursor-not-allowed opacity-60')}>
          <input
            {...inputProps}
            ref={ref}
            id={fieldId}
            type="radio"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            aria-describedby={describedByValue || undefined}
            aria-invalid={showError || ariaInvalid || undefined}
            onChange={onChange}
            className={cn(SELECTION_CONTROL_CLASS, 'mt-0.5 rounded-full', showError && 'outline-destructive', className)}
          />
          <span className="min-w-0 text-sm leading-relaxed text-foreground">{label}</span>
        </label>
        {helperText ? <p id={helperId} className="ml-8 mt-1 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
        {error ? <p id={errorId} className="ml-8 mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
      </div>
    );
  },
);
Radio.displayName = 'Radio';
