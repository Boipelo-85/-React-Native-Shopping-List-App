import { router, useSegments } from 'expo-router';
import { useEffect, type PropsWithChildren } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAppSelector } from '@/hooks/reduxHooks';

export function RegistrationGate({ children }: PropsWithChildren) {
  const user = useAppSelector((state) => state.user.currentUser);
  const segments = useSegments();
  const route = segments[0];
  const isAuthRoute = route === 'register' || route === 'login';
  const isOnRegister = route === 'register';

  useEffect(() => {
    if (!user && !isOnRegister) {
      router.replace('/register');
    } else if (user && isAuthRoute) {
      router.replace('/(tabs)');
    }
  }, [isAuthRoute, isOnRegister, user]);

  if ((!user && !isOnRegister) || (user && isAuthRoute)) {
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
