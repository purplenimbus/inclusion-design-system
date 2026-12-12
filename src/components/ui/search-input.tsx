import { forwardRef, useRef, useState, type ChangeEvent, type ChangeEventHandler, type InputHTMLAttributes, type KeyboardEventHandler, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './input-group';
import { type FieldSize } from './field-size';

export type { FieldSize } from './field-size';

type NativeSearchInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange'
> & {
  label: string;
  size?: FieldSize;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onSearch?: (value: string) => void;
  searchButton?: boolean;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  containerClassName?: string;
};

type ControlledSearchValueProps = {
  value: string;
  onValueChange: (value: string) => void;
  defaultValue?: never;
};

type UncontrolledSearchValueProps = {
  value?: undefined;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

/** Controlled SearchInput requires onValueChange so its clear action can update the owner's value. */
export type SearchInputProps = NativeSearchInputProps &
  (ControlledSearchValueProps | UncontrolledSearchValueProps);

/** Search text entry with Inclusion's shared floating field, native search semantics, and optional local action. */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({
    label,
    size = 'md',
    value,
    defaultValue = '',
    onChange,
    onValueChange,
    onSearch,
    searchButton = false,
    helperText,
    error,
    invalid,
    containerClassName,
    id,
    disabled = false,
    readOnly = false,
    className,
    onKeyDown,
    ...inputProps
  }, ref) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const inputRef = useRef<HTMLInputElement>(null);
    const currentValue = value === undefined ? uncontrolledValue : value;
    const canClear = currentValue.length > 0 && !disabled && !readOnly;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.currentTarget.value;
      if (value === undefined) setUncontrolledValue(nextValue);
      onChange?.(event);
      onValueChange?.(nextValue);
    };

    const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
      onKeyDown?.(event);
      if (
        !event.defaultPrevented &&
        event.key === 'Enter' &&
        !event.nativeEvent.isComposing &&
        event.nativeEvent.keyCode !== 229 &&
        !disabled &&
        !readOnly &&
        onSearch
      ) {
        event.preventDefault();
        onSearch(event.currentTarget.value);
      }
    };

    const clear = () => {
      if (!canClear) return;
      if (value === undefined) setUncontrolledValue('');
      onValueChange?.('');
      inputRef.current?.focus();
    };

    return (
      <InputGroup
        id={id}
        label={label}
        size={size}
        helperText={helperText}
        error={error}
        invalid={invalid}
        disabled={disabled}
        className={cn('w-full', containerClassName)}
      >
        <InputGroupAddon aria-hidden="true">
          <Search className="size-4" />
        </InputGroupAddon>
        <InputGroupInput
          {...inputProps}
          ref={(node) => {
            inputRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          type="search"
          value={currentValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          readOnly={readOnly}
          className={cn('[&::-webkit-search-cancel-button]:hidden', className)}
        />
        {canClear ? (
          <InputGroupButton
            aria-label="Clear search"
            type="button"
            onClick={clear}
            className="px-3"
          >
            <X aria-hidden="true" className="size-4" />
          </InputGroupButton>
        ) : null}
        {searchButton && onSearch ? (
          <InputGroupButton
            type="button"
            disabled={disabled || readOnly}
            onClick={() => onSearch(currentValue)}
            className="px-4"
          >
            Search
          </InputGroupButton>
        ) : null}
      </InputGroup>
    );
  },
);
SearchInput.displayName = 'SearchInput';
