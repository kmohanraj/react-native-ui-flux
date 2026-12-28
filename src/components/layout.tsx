import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme, useLabels } from "../theme";
import { SectionTitle, Body } from "./kit";

export type DialogProps = {
  title: string;
  children: ReactNode;
  visible: boolean;
  onClose: () => void;
  style?: StyleProp<ViewStyle>;
  footer?: ReactNode;
};
function Panel({
  title,
  children,
  visible,
  onClose,
  style,
  footer,
  sheet,
}: DialogProps & { sheet: boolean }) {
  const { colors, radius, spacing } = useTheme();
  const labels = useLabels();
  return (
    <Modal
      transparent
      animationType={sheet ? "slide" : "fade"}
      visible={visible}
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: colors.overlay,
          justifyContent: sheet ? "flex-end" : "center",
          padding: sheet ? 0 : spacing.page,
        }}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          accessible={false}
          onPress={onClose}
        />
        <SafeAreaView
          edges={sheet ? ["bottom", "left", "right"] : []}
          accessibilityViewIsModal
          style={[
            {
              width: "100%",
              maxWidth: 520,
              maxHeight: "85%",
              alignSelf: "center",
              padding: spacing.card,
              gap: 12,
              backgroundColor: colors.surface,
              borderRadius: radius.sheet,
            },
            sheet && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
            style,
          ]}
        >
          {sheet && (
            <View
              style={{
                alignSelf: "center",
                width: 38,
                height: 4,
                borderRadius: 2,
                backgroundColor: colors.border,
              }}
            />
          )}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1 }}>
              <SectionTitle>{title}</SectionTitle>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={labels.close}
              onPress={onClose}
              style={{
                minHeight: 44,
                minWidth: 44,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Body style={{ color: colors.green }}>{labels.close}</Body>
            </Pressable>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ gap: spacing.gap }}
          >
            {children}
          </ScrollView>
          {footer}
        </SafeAreaView>
      </View>
    </Modal>
  );
}
export function Dialog(props: DialogProps) {
  return <Panel {...props} sheet={false} />;
}
export function BottomSheet(props: DialogProps) {
  return <Panel {...props} sheet />;
}
export function Loader({
  label,
  style,
}: {
  label?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const labels = useLabels();
  return (
    <ActivityIndicator
      accessible
      accessibilityRole="progressbar"
      accessibilityState={{ busy: true }}
      accessibilityLabel={label ?? labels.loading}
      style={style}
      color={colors.green}
    />
  );
}
export function Checkbox({
  label,
  checked,
  onChange,
  disabled,
  style,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          minHeight: 44,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <Text
        style={{
          borderRadius: 5,
          borderWidth: 1,
          borderColor: colors.green,
          width: 21,
          height: 21,
          textAlign: "center",
          color: colors.white,
          backgroundColor: checked ? colors.primaryFill : colors.surface,
        }}
      >
        {checked ? "✓" : ""}
      </Text>
      <Body>{label}</Body>
    </Pressable>
  );
}
