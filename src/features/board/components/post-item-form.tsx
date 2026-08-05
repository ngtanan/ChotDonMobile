import { useForm } from '@tanstack/react-form';
import * as React from 'react';
import { Text, View } from 'react-native';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { LabeledInput } from '@/components/ui/labeled-input';

const schema = z.object({
  name: z.string().min(1, 'Tên sản phẩm không được để trống'),
  seller: z.string().min(1, 'Người bán không được để trống'),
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
          <LabeledInput field={field} label="Tên sản phẩm" placeholder="Tên sản phẩm" />
        )}
      />
      <form.Field
        name="seller"
        children={field => (
          <LabeledInput field={field} label="Người bán" placeholder="Người bán" />
        )}
      />
      <form.Field
        name="image"
        children={field => (
          <LabeledInput
            field={field}
            label="Link ảnh (URL)"
            placeholder="https://…"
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
            label="Giá khởi điểm (VNĐ)"
            placeholder="10.000"
            keyboardType="number-pad"
          />
        )}
      />
      <form.Field
        name="minutes"
        children={field => (
          <LabeledInput
            field={field}
            label="Thời gian (phút)"
            placeholder="5"
            keyboardType="number-pad"
          />
        )}
      />

      {error ? <Text className="mt-3 text-sm text-chotdon-danger">{error}</Text> : null}

      <Button
        label="Đăng sản phẩm 🎉"
        className="mt-5 bg-chotdon-accent"
        textClassName="text-chotdon-accent-ink font-extrabold"
        loading={busy}
        onPress={form.handleSubmit}
      />
    </View>
  );
}
