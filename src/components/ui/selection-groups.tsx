import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/utils';
import {
  groupDescriptionIds,
  groupLayoutClass,
  SELECTION_CONTROL_CLASS,
  type CheckboxGroupProps,
  type GroupLayout,
  type RadioGroupProps,
  type SelectionOption,
} from './selection-control-shared';

function ChoiceCard({
  option,
  inputId,
  type,
  name,
  checked,
  disabled,
  required,
  form,
  describedBy,
  invalid,
  onChange,
}: {
  option: SelectionOption;
  inputId: string;
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  disabled: boolean;
  required?: boolean;
  form?: string;
  describedBy?: string;
  invalid: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const isDisabled = disabled || Boolean(option.disabled);
  return (
    <label
      htmlFor={inputId}
      className={cn(
        'flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors motion-reduce:transition-none focus-within:outline-2 focus-within:outline-ring focus-within:outline-offset-2',
        checked ? 'border-primary bg-secondary/30' : 'border-border bg-card/50 hover:bg-card/80',
        invalid && 'border-destructive',
        isDisabled && 'cursor-not-allowed opacity-55',
      )}
    >
      <input
        id={inputId}
        type={type}
        name={name}
        value={option.value}
        checked={checked}
        disabled={isDisabled}
        required={required}
        form={form}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        onChange={onChange}
        className={cn(SELECTION_CONTROL_CLASS, 'mt-0.5')}
      />
      {option.leadingIcon ? (
        <span aria-hidden="true" className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
          {option.leadingIcon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-semibold leading-snug text-foreground">{option.title}</span>
        {option.description ? <span className="mt-1 block break-words text-xs leading-relaxed text-muted-foreground">{option.description}</span> : null}
      </span>
    </label>
  );
}

function GroupFeedback({
  id,
  helperText,
  error,
}: {
  id: string;
  helperText?: ReactNode;
  error?: ReactNode;
}) {
  return (
    <>
      {helperText ? <p id={`${id}-helper`} className="mt-2 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
      {error ? <p id={`${id}-error`} className="mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
    </>
  );
}

function resetFormForGroup(formId: string | undefined, fieldset: HTMLFieldSetElement | null) {
  return formId
    ? document.getElementById(formId) as HTMLFormElement | null
    : fieldset?.closest('form') ?? null;
}

function clearGroupValidity(fieldset: HTMLFieldSetElement | null) {
  fieldset?.querySelectorAll<HTMLInputElement>('input').forEach((input) => input.setCustomValidity(''));
}

/** Native, exactly-one-choice radio cards with native form and keyboard behavior. */
export function RadioGroup({
  legend,
  options,
  value,
  defaultValue,
  onValueChange,
  onChange,
  helperText,
  error,
  invalid = false,
  disabled = false,
  name,
  form,
  required,
  layout = 'vertical',
  className,
  id,
  'aria-describedby': describedBy,
  ...fieldsetProps
}: RadioGroupProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const groupName = name ?? `${generatedId}-radio`;
  const isControlled = value !== undefined;
  const initialValueRef = useRef(defaultValue ?? '');
  const [localValue, setLocalValue] = useState(initialValueRef.current);
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const selectedValue = isControlled ? value : localValue;
  const showError = Boolean(error) || invalid;
  const feedbackIds = groupDescriptionIds(groupId, helperText, error, describedBy);

  useEffect(() => {
    if (isControlled) return;
    const formElement = resetFormForGroup(form, fieldsetRef.current);
    if (!formElement) return;
    const syncAfterReset = (event: Event) => {
      window.setTimeout(() => {
        if (event.defaultPrevented) return;
        setLocalValue(initialValueRef.current);
      }, 0);
    };
    formElement.addEventListener('reset', syncAfterReset);
    return () => formElement.removeEventListener('reset', syncAfterReset);
  }, [form, isControlled]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.currentTarget.value;
    if (!isControlled) setLocalValue(nextValue);
    onChange?.(event);
    onValueChange?.(nextValue);
  };

  return (
    <fieldset
      {...fieldsetProps}
      ref={fieldsetRef}
      id={groupId}
      disabled={disabled}
      aria-describedby={feedbackIds}
      aria-invalid={showError || undefined}
      className={cn('min-w-0 space-y-3', className)}
    >
      <legend className="text-sm font-semibold leading-snug text-foreground">{legend}{required ? <span aria-hidden="true" className="ml-1 text-destructive">*</span> : null}</legend>
      <div className={groupLayoutClass(layout)}>
        {options.map((option, index) => (
          <ChoiceCard
            key={option.value}
            option={option}
            inputId={`${groupId}-option-${index}`}
            type="radio"
            name={groupName}
            checked={selectedValue === option.value}
            disabled={disabled}
            required={required}
            form={form}
            describedBy={feedbackIds}
            invalid={showError}
            onChange={handleChange}
          />
        ))}
      </div>
      <GroupFeedback id={groupId} helperText={helperText} error={error} />
    </fieldset>
  );
}

/** Native independently selectable checkbox cards with group-level required validation. */
export function CheckboxGroup({
  legend,
  options,
  values,
  defaultValues,
  onValuesChange,
  onChange,
  helperText,
  error,
  invalid = false,
  disabled = false,
  name,
  form,
  required = false,
  layout = 'vertical',
  className,
  id,
  'aria-describedby': describedBy,
  ...fieldsetProps
}: CheckboxGroupProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const groupName = name ?? `${generatedId}-checkbox`;
  const isControlled = values !== undefined;
  const initialValuesRef = useRef<string[]>([...(defaultValues ?? [])]);
  const [localValues, setLocalValues] = useState(initialValuesRef.current);
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const [requiredAttempted, setRequiredAttempted] = useState(false);
  const selectedValues = isControlled ? values : localValues;
  const hasEnabledSelection = options.some(
    (option) => !option.disabled && selectedValues.includes(option.value),
  );
  const requiredMissing = required && !disabled && !hasEnabledSelection;
  const requiredError = requiredAttempted && requiredMissing
    ? 'Choose at least one available option.'
    : undefined;
  const feedbackError = error ?? requiredError;
  const showError = Boolean(feedbackError) || invalid;
  const feedbackIds = groupDescriptionIds(groupId, helperText, feedbackError, describedBy);

  useEffect(() => {
    if (!required) {
      clearGroupValidity(fieldsetRef.current);
      return;
    }
    const inputs = Array.from(
      fieldsetRef.current?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]') ?? [],
    );
    inputs.forEach((input) => input.setCustomValidity(''));
    if (disabled || inputs.some((input) => !input.disabled && input.checked)) return;
    const firstEnabled = inputs.find((input) => !input.disabled);
    firstEnabled?.setCustomValidity('Choose at least one available option.');
  }, [required, disabled, selectedValues, options]);

  useEffect(() => {
    if (isControlled) return;
    const formElement = resetFormForGroup(form, fieldsetRef.current);
    if (!formElement) return;
    const syncAfterReset = (event: Event) => {
      window.setTimeout(() => {
        if (event.defaultPrevented) return;
        setLocalValues([...initialValuesRef.current]);
        setRequiredAttempted(false);
        clearGroupValidity(fieldsetRef.current);
      }, 0);
    };
    formElement.addEventListener('reset', syncAfterReset);
    return () => formElement.removeEventListener('reset', syncAfterReset);
  }, [form, isControlled]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const changedValue = event.currentTarget.value;
    const nextValues = event.currentTarget.checked
      ? Array.from(new Set([...selectedValues, changedValue]))
      : selectedValues.filter((selected) => selected !== changedValue);
    if (!isControlled) setLocalValues(nextValues);
    onChange?.(event);
    onValuesChange?.(nextValues);
  };

  const handleInvalidCapture = (event: FormEvent<HTMLFieldSetElement>) => {
    setRequiredAttempted(true);
    fieldsetProps.onInvalidCapture?.(event);
  };

  return (
    <fieldset
      {...fieldsetProps}
      ref={fieldsetRef}
      id={groupId}
      disabled={disabled}
      aria-describedby={feedbackIds}
      aria-invalid={showError || undefined}
      onInvalidCapture={handleInvalidCapture}
      className={cn('min-w-0 space-y-3', className)}
    >
      <legend className="text-sm font-semibold leading-snug text-foreground">{legend}{required ? <span aria-hidden="true" className="ml-1 text-destructive">*</span> : null}</legend>
      <div className={groupLayoutClass(layout)}>
        {options.map((option, index) => (
          <ChoiceCard
            key={option.value}
            option={option}
            inputId={`${groupId}-option-${index}`}
            type="checkbox"
            name={groupName}
            checked={selectedValues.includes(option.value)}
            disabled={disabled}
            form={form}
            describedBy={feedbackIds}
            invalid={showError}
            onChange={handleChange}
          />
        ))}
      </div>
      <GroupFeedback id={groupId} helperText={helperText} error={feedbackError} />
    </fieldset>
  );
}
