import { router, useSegments } from 'expo-router';
import { useEffect, type PropsWithChildren } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAppSelector } from '@/hooks/reduxHooks';

export function RegistrationGate({ children }: PropsWithChildren) {
  const user = useAppSelector((state) => state.user.currentUser);
  const segments = useSegments();
  const route = segments[0];
  const isAuthRoute = route === 'register' || route === 'login';

  useEffect(() => {
    if (!user && !isAuthRoute) {
      router.replace('/login');
    } else if (user && isAuthRoute) {
      router.replace('/(tabs)');
    }
  }, [isAuthRoute, user]);

  if ((!user && !isAuthRoute) || (user && isAuthRoute)) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#2588D9" />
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
    backgroundColor: '#F2F6FB',
  },
});
