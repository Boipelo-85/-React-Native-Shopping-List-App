import { useEffect, useState, type PropsWithChildren } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAppDispatch } from '@/hooks/reduxHooks';
import { hydrateShoppingItems } from '@/store/shoppingSlice';
import { loadShoppingItems } from '@/services/storageService';

export function ShoppingPersistenceGate({ children }: PropsWithChildren) {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    loadShoppingItems()
      .then((items) => {
        if (isMounted) dispatch(hydrateShoppingItems(items));
      })
      .catch((error: unknown) => {
        console.warn('Could not load saved shopping items.', error);
      })
      .finally(() => {
        if (isMounted) setIsReady(true);
      });

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (!isReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#2667E8" />
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F6F3',
  },
});
