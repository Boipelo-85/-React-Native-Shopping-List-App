import { AppText as Text } from '@/components/AppText';
import { Pressable, StyleSheet, View } from "react-native";

export type FeedbackKind = "success" | "error";

//Feedback section
interface FeedbackToastProps {
  message: string;
  kind: FeedbackKind;
  onDismiss: () => void;
}

//Export section for the toast section. In other files
export function FeedbackToast({
  message,
  kind,
  onDismiss,
}: FeedbackToastProps) {
  const isSuccess = kind === "success";

  return (
    <View pointerEvents="box-none" style={styles.positioner}>
      <Pressable
        accessibilityLabel={`${message}. Dismiss notification`}
        accessibilityRole="button"
        onPress={onDismiss}
        style={[
          styles.toast,
          isSuccess ? styles.successToast : styles.errorToast,
        ]}
      >
        <View
          style={[
            styles.icon,
            isSuccess ? styles.successIcon : styles.errorIcon,
          ]}
        >
          <Text style={styles.iconText}>{isSuccess ? "✓" : "!"}</Text>
        </View>
        <Text accessibilityLiveRegion="polite" style={styles.message}>
          {message}
        </Text>
        <Text style={styles.dismissMark}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  positioner: {
    position: "absolute",
    top: 12,
    left: 16,
    right: 16,
    zIndex: 20,
    elevation: 20,
    alignItems: "center",
  },
  toast: {
    width: "100%",
    maxWidth: 480,
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    shadowColor: "#172033",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
  },
  successToast: {
    borderColor: "#C7E9D3",
  },
  errorToast: {
    borderColor: "#F0C8C5",
  },
  icon: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },
  successIcon: {
    backgroundColor: "#E4F5EA",
  },
  errorIcon: {
    backgroundColor: "#FCE9E7",
  },
  iconText: {
    color: "#27313B",
    fontSize: 15,
    fontWeight: "800",
  },
  message: {
    flex: 1,
    color: "#27313B",
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "500",
  },
  dismissMark: {
    color: "#9299A5",
    fontSize: 21,
    lineHeight: 24,
    paddingHorizontal: 3,
  },
});
