import { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, StyleSheet, View } from "react-native";
import { themedStyles, useLabels } from "../theme";

export type SkeletonKind =
  | "page"
  | "rows"
  | "row"
  | "hero"
  | "metrics"
  | "form"
  | "map"
  | "field"
  | "line";

function Shape({ kind }: { kind: SkeletonKind }) {
  const styles = useStyles();
  if (kind === "line") return <View style={styles.line} />;
  if (kind === "field") return <View style={styles.field} />;
  if (kind === "map") return <View style={styles.map} />;
  if (kind === "metrics")
    return (
      <View style={styles.horizontal}>
        <View style={styles.metric} />
        <View style={styles.metric} />
      </View>
    );
  if (kind === "hero")
    return (
      <View style={styles.hero}>
        <View style={styles.short} />
        <View style={styles.amount} />
        <View style={styles.line} />
      </View>
    );
  if (kind === "form")
    return (
      <View style={styles.group}>
        <View style={styles.short} />
        <Shape kind="field" />
        <Shape kind="field" />
        <Shape kind="field" />
      </View>
    );
  if (kind === "page")
    return (
      <View style={styles.page}>
        <View style={styles.amount} />
        <Shape kind="metrics" />
        <Shape kind="field" />
        <Shape kind="rows" />
      </View>
    );
  return (
    <View style={styles.group}>
      {Array.from({ length: kind === "row" ? 1 : 3 }, (_, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.avatar} />
          <View style={styles.identity}>
            <View style={styles.line} />
            <View style={styles.short} />
          </View>
          <View style={styles.badge} />
        </View>
      ))}
    </View>
  );
}

export function Skeleton({
  kind = "rows",
  style,
}: {
  style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
  kind?: SkeletonKind;
}) {
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence(
        [0.5, 1].map((toValue) =>
          Animated.timing(opacity, {
            toValue,
            duration: 720,
            useNativeDriver: true,
            isInteraction: false,
          }),
        ),
      ),
    );
    let active = true;
    const update = (reduce: boolean) => {
      if (!active) return;
      pulse.stop();
      opacity.setValue(1);
      if (!reduce) {
        pulse.reset();
        pulse.start();
      }
    };
    const listener = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      update,
    );
    void AccessibilityInfo.isReduceMotionEnabled()
      .then(update)
      .catch(() => update(true));
    return () => {
      active = false;
      listener.remove();
      pulse.stop();
    };
  }, [opacity]);
  return (
    <Animated.View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={useLabels().loading}
      accessibilityState={{ busy: true }}
      pointerEvents="none"
      style={[{ opacity, alignSelf: "stretch" }, style]}
    >
      <Shape kind={kind} />
    </Animated.View>
  );
}

const useStyles = themedStyles((color) =>
  StyleSheet.create({
    horizontal: { flexDirection: "row", gap: 12 },
    group: { gap: 12 },
    page: { padding: 20, gap: 18 },
    hero: {
      backgroundColor: color.background,
      borderRadius: 28,
      padding: 20,
      gap: 20,
      minHeight: 162,
      justifyContent: "center",
    },
    metric: {
      flex: 1,
      height: 96,
      borderRadius: 20,
      backgroundColor: color.border,
    },
    amount: {
      width: "55%",
      height: 28,
      borderRadius: 10,
      backgroundColor: color.border,
    },
    map: { height: 330, borderRadius: 26, backgroundColor: color.border },
    field: { height: 46, borderRadius: 16, backgroundColor: color.border },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      padding: 16,
      borderRadius: 22,
      backgroundColor: color.surface,
    },
    identity: { flex: 1, gap: 10 },
    avatar: {
      width: 44,
      height: 44,
      backgroundColor: color.tint,
      borderRadius: 16,
    },
    line: {
      height: 13,
      width: "82%",
      borderRadius: 7,
      backgroundColor: color.border,
    },
    short: {
      height: 11,
      width: "44%",
      borderRadius: 6,
      backgroundColor: color.border,
    },
    badge: {
      width: 54,
      height: 22,
      borderRadius: 12,
      backgroundColor: color.tint,
    },
  }),
);
