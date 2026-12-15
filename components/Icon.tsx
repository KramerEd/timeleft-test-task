import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Platform, useWindowDimensions } from 'react-native';

/**
 * A platform symbol at a fixed size. On Android a symbol is a glyph of a font, so the text size setting of the
 * device scales it while its box keeps the size: at a large setting the glyph is cut. This divides the scale out.
 */
export function Icon({ name, size, color }: { name: SymbolViewProps['name']; size: number; color: string }) {
  const { fontScale } = useWindowDimensions();
  return (
    <SymbolView name={name} tintColor={color} size={Platform.OS === 'android' ? size / fontScale : size} style={{ width: size, height: size }} />
  );
}
