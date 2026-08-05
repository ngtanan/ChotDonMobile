import type { AnyFieldApi } from '@tanstack/react-form';
import type { ComponentProps } from 'react';
import * as React from 'react';
import { Text } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { getFieldError } from '@/components/ui/form-utils';
import { Input } from '@/components/ui/input';

type Props = {
  field: AnyFieldApi;
  label?: string;
} & Omit<ComponentProps<typeof Input>, 'value' | 'onBlur' | 'onChangeText' | 'error' | 'label'>;

/**
 * Binds a TanStack Form text field to the shared Input primitive, wiring value,
 * blur, change and validation error in one place.
 *
 * The label is rendered here rather than through Input's own `label` slot: that
 * slot's classes are light-theme and only flip on `dark:`, which would leave it
 * unreadable on ChotDon's always-dark screens.
 */
export function LabeledInput({ field, label, className, ...inputProps }: Props) {
  const faint = useCSSVariable('--color-chotdon-faint') as string;

  return (
    <>
      {label
        ? <Text className="mt-3 mb-1 text-xs text-chotdon-muted">{label}</Text>
        : null}
      <Input
        {...inputProps}
        className={
          className
          ?? 'rounded-xl border border-chotdon-border bg-chotdon-sunken px-4 py-3 text-chotdon-text'
        }
        placeholderTextColor={faint}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChangeText={field.handleChange}
        error={getFieldError(field)}
      />
    </>
  );
}
