import { useEffect, useState, type PropsWithChildren } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { useAppDispatch } from "@/hooks/reduxHooks";
import { loadCurrentUser, loadShoppingData } from "@/services/storageService";
import { hydrateShoppingData } from "@/store/shoppingSlice";
import { setCurrentUser } from "@/store/userSlice";

//Shopping persistence gatewaye section
export function ShoppingPersistenceGate({ children }: PropsWithChildren) {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    loadCurrentUser()
      .then(async (user) => {
        if (!isMounted) return;
        dispatch(setCurrentUser(user));
        if (!user) {
          dispatch(hydrateShoppingData({ lists: {}, items: {} }));
          return;
        }
        try {
          dispatch(hydrateShoppingData(await loadShoppingData(user.id)));
        } catch (error) {
          console.warn("Could not load saved shopping items.", error);
        }
      })
      .catch((error: unknown) => {
        console.warn("Could not load the saved profile.", error);
        if (isMounted) dispatch(hydrateShoppingData({ lists: {}, items: {} }));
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
        <ActivityIndicator color="#2588D9" />
      </View>
    );
  }

  return children;
}

//Styilng for the texts and the data storted.
const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F6FB",
  },
});
