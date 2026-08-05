import { useForm } from '@tanstack/react-form';
import * as React from 'react';
import { Text, View } from 'react-native';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { LabeledInput } from '@/components/ui/labeled-input';
import { translate } from '@/lib/i18n';

const schema = z.object({
  name: z.string().min(1, translate('board.name_required')),
  seller: z.string().min(1, translate('board.seller_required')),
  image: z.string(),
  startPrice: z.string(),
  minutes: z.string(),
});

export type PostItemFormValues = z.infer<typeof schema>;

type Props = {
  defaultSeller: string;
  onSubmit: (values: PostItemFormValues) => void;
  error?: string;
  busy?: boolean;
};

export function PostItemForm({ defaultSeller, onSubmit, error, busy = false }: Props) {
  const form = useForm({
    defaultValues: {
      name: '',
      seller: defaultSeller,
      image: '',
      startPrice: '',
      minutes: '5',
    } as PostItemFormValues,
    validators: { onChange: schema },
    onSubmit: async ({ value }) => onSubmit(value),
  });

  return (
    <View>
      <form.Field
        name="name"
        children={field => (
          <LabeledInput field={field} label={translate('board.name_label')} placeholder={translate('board.name_placeholder')} />
        )}
      />
      <form.Field
        name="seller"
        children={field => (
          <LabeledInput field={field} label={translate('board.seller_label')} placeholder={translate('board.seller_placeholder')} />
        )}
      />
      <form.Field
        name="image"
        children={field => (
          <LabeledInput
            field={field}
            label={translate('board.image_label')}
            placeholder={translate('board.image_placeholder')}
            autoCapitalize="none"
            keyboardType="url"
          />
        )}
      />
      <form.Field
        name="startPrice"
        children={field => (
          <LabeledInput
            field={field}
            label={translate('board.price_label')}
            placeholder={translate('board.price_placeholder')}
            keyboardType="number-pad"
          />
        )}
      />
      <form.Field
        name="minutes"
        children={field => (
          <LabeledInput
            field={field}
            label={translate('board.minutes_label')}
            placeholder={translate('board.minutes_placeholder')}
            keyboardType="number-pad"
          />
        )}
      />

      {error ? <Text className="mt-3 text-sm text-chotdon-danger">{error}</Text> : null}

      <Button
        label={translate('board.post_submit')}
        className="mt-5 bg-chotdon-accent"
        textClassName="text-chotdon-accent-ink font-extrabold"
        loading={busy}
        onPress={form.handleSubmit}
      />
    </View>
  );
}
