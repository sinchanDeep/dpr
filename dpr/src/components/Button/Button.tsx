import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';

type Props = Omit<PressableProps, 'children'> & {
  title: string;
  variant?: 'primary' | 'outline';
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({ title, variant = 'primary', loading, icon, disabled, ...props }: Props) {
  const primary = variant === 'primary';
  const inactive = disabled || loading;

  return (
    <Pressable
      {...props}
      disabled={inactive}
      accessibilityRole="button"
      className={`h-12 flex-row items-center justify-center gap-2 rounded-xl px-4 active:opacity-80 ${
        primary ? 'bg-blue-500' : 'border border-neutral-300 dark:border-neutral-700'
      } ${inactive ? 'opacity-50' : ''}`}
    >
      {loading ? (
        <ActivityIndicator color={primary ? '#fff' : '#3b82f6'} />
      ) : (
        <>
          {icon}
          <Text className={`text-base font-semibold ${primary ? 'text-white' : 'text-neutral-900 dark:text-white'}`}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}