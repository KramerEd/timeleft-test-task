import { Text as NativeText, type TextProps } from 'react-native';

import { type, useColors } from '@/constants/theme';

type Props = TextProps & {
  variant?: keyof typeof type;
  /** `secondary` is for text that supports the line above it. */
  tone?: 'ink' | 'secondary';
};

/** Text in a type style and a colour of the theme. It follows the system text size. */
export function Text({ variant = 'body', tone = 'ink', style, ...props }: Props) {
  const colors = useColors();
  return <NativeText style={[type[variant], { color: colors[tone] }, style]} {...props} />;
}
