import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

type ShoppingInputProps = Omit<TextInputProps, 'style'>;

export function ShoppingInput(props: ShoppingInputProps) {
  return (
    <TextInput
      {...props}
      accessibilityLabel={props.accessibilityLabel ?? 'Shopping item name'}
      returnKeyType={props.returnKeyType ?? 'done'}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    flex: 1,
    borderWidth: 1,
    borderColor: '#C9CDD4',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#20242B',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
});
