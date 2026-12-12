import type {
  ChangeEvent,
  FieldsetHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

export type NativeSelectionProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'checked' | 'defaultChecked'
>;

export interface SelectionFieldProps {
  label: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  containerClassName?: string;
}

export const SELECTION_CONTROL_CLASS =
  'h-5 w-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed';

export interface SelectionOption {
  value: string;
  title: ReactNode;
  description?: ReactNode;
  leadingIcon?: ReactNode;
  disabled?: boolean;
}

export type GroupLayout = 'vertical' | 'horizontal' | 'responsive';
export type NativeGroupProps = Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  'children' | 'onChange' | 'disabled' | 'name'
>;

export interface SharedGroupProps extends NativeGroupProps {
  legend: ReactNode;
  options: SelectionOption[];
  helperText?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  name?: string;
  form?: string;
  required?: boolean;
  layout?: GroupLayout;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export interface RadioGroupProps extends SharedGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export interface CheckboxGroupProps extends SharedGroupProps {
  values?: string[];
  defaultValues?: string[];
  onValuesChange?: (values: string[]) => void;
}

export function groupLayoutClass(layout: GroupLayout): string {
  if (layout === 'horizontal') return 'grid gap-3 sm:grid-cols-2';
  if (layout === 'responsive') return 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3';
  return 'grid gap-3';
}

export function groupDescriptionIds(
  id: string,
  helperText: ReactNode,
  error: ReactNode,
  describedBy?: string,
) {
  return [
    describedBy,
    helperText ? `${id}-helper` : undefined,
    error ? `${id}-error` : undefined,
  ].filter(Boolean).join(' ') || undefined;
}
