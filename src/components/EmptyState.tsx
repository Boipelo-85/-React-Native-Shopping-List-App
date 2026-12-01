import { StyleSheet, Text, View } from 'react-native';

export function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛒</Text>
      <Text style={styles.title}>Your list is empty</Text>
      <Text style={styles.message}>Add an item above to start your shopping list.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
    gap: 8,
  },
  icon: {
    fontSize: 36,
    marginBottom: 4,
  },
  title: {
    color: '#20242B',
    fontSize: 18,
    fontWeight: '700',
  },
  message: {
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
  },
});
