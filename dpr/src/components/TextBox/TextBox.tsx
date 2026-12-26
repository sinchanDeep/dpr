import { Ionicons } from '@expo/vector-icons';
import { useState, type Ref } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  prefix?: string;
  ref?: Ref<TextInput>;
};

export function TextBox({ label, error, prefix, onFocus, onBlur, secureTextEntry, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));
  const isPassword = secureTextEntry !== undefined;
  const border = error
    ? 'border-red-500'
    : focused
      ? 'border-blue-500'
      : 'border-neutral-300 dark:border-neutral-700';

  return (
    <View className="gap-2">
      {label && <Text className="text-sm font-medium text-neutral-900 dark:text-white">{label}</Text>}
      <View className={`flex-row items-center rounded-xl border px-3.5 ${border}`}>
        {prefix && <Text className="mr-2 text-base text-neutral-900 dark:text-white">{prefix}</Text>}
        <TextInput
          {...props}
          secureTextEntry={isPassword ? hidden : false}
          className="flex-1 py-3 text-base text-neutral-900 dark:text-white"
          placeholderTextColor="#888"
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setHidden((value) => !value)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          >
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color="#A3A8A5" />
          </Pressable>
        ) : null}
      </View>
      {error && <Text className="text-xs text-red-500">{error}</Text>}
    </View>
  );
}