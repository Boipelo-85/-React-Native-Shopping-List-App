import { AppText as Text } from "@/components/AppText";
import {
    TabList,
    Tabs,
    TabSlot,
    TabTrigger,
    type TabListProps,
    type TabTriggerSlotProps,
} from "expo-router/ui";
import { SymbolView } from "expo-symbols";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, View } from "react-native";

//Initizalizing the platform system section
type CrossPlatformSymbol = ComponentProps<typeof SymbolView>["name"];

//Tab swtich section . for lal three tabs (Home,List,Profile)
export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: "100%" }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/(tabs)" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="lists" href="/(tabs)/lists" asChild>
            <TabButton>Lists</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/(tabs)/profile" asChild>
            <TabButton>Profile</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

//Tab section for variables
//Toggle section for three buttons or tabs section
function TabButton({
  children,
  isFocused,
  ref: _tabRef,
  ...props
}: TabTriggerSlotProps) {
  const label = String(children);
  const symbol: CrossPlatformSymbol =
    label === "Home"
      ? { ios: "house", android: "home", web: "home" }
      : label === "Lists"
        ? { ios: "list.bullet", android: "checklist", web: "checklist" }
        : { ios: "person.crop.circle", android: "person", web: "person" };

  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <View style={[styles.tabButton, isFocused && styles.tabButtonSelected]}>
        <SymbolView
          name={symbol}
          size={19}
          tintColor={isFocused ? "#2588D9" : "#626A73"}
        />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelSelected]}>
          {children}
        </Text>
      </View>
    </Pressable>
  );
}

//Function for the tabs section.
function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.innerContainer}>{props.children}</View>
    </View>
  );
}

//Styling section for
const styles = StyleSheet.create({
  tabListContainer: {
    position: "absolute",
    bottom: 10,
    width: "100%",
    alignItems: "center",
  },
  innerContainer: {
    width: "90%",
    maxWidth: 380,
    minHeight: 64,
    padding: 6,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    shadowColor: "#20242B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  tabButton: {
    minWidth: 76,
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  tabButtonSelected: {
    backgroundColor: "#EAF4FC",
  },
  tabLabel: {
    color: "#626A73",
    fontSize: 10,
  },
  tabLabelSelected: {
    color: "#2588D9",
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.65,
  },
});
