import { useForm } from '@tanstack/react-form';
import * as React from 'react';
import { Text, View } from 'react-native';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { LabeledInput } from '@/components/ui/labeled-input';
import { translate } from '@/lib/i18n';

const schema = z.object({
  code: z.string().min(1, translate('groups.code_required')),
});

export type JoinCodeFormValues = z.infer<typeof schema>;

type Props = {
  onSubmit: (values: JoinCodeFormValues) => void;
  /** Server-side failure, e.g. "Nhóm không tồn tại". */
  error?: string;
  busy?: boolean;
};

export function JoinCodeForm({ onSubmit, error, busy = false }: Props) {
  const form = useForm({
    defaultValues: { code: '' } as JoinCodeFormValues,
    validators: { onChange: schema },
    onSubmit: async ({ value }) => onSubmit(value),
  });

  return (
    <View>
      <form.Field
        name="code"
        children={field => (
          <LabeledInput
            field={field}
            placeholder={translate('groups.code_placeholder')}
            className="mt-6 rounded-xl border border-chotdon-border bg-chotdon-sunken px-4 py-3 text-lg font-bold tracking-[2px] text-chotdon-text"
            autoCapitalize="characters"
            maxLength={6}
            autoFocus
            onSubmitEditing={form.handleSubmit}
          />
        )}
      />

      {error ? <Text className="mt-3 text-sm text-chotdon-danger">{error}</Text> : null}

      <Button
        label={translate('groups.join_submit')}
        className="mt-4 bg-chotdon-accent"
        textClassName="text-chotdon-accent-ink font-extrabold"
        loading={busy}
        onPress={form.handleSubmit}
      />
    </View>
  );
}
