import { themedStyles, usePalette, useLabels } from "../theme";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Action, ClearButton } from "./kit";

function localToday() {
  const now = new Date();
  return format(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}
const parse = (value: string) => new Date(`${value}T00:00:00Z`);
const format = (value: Date) => value.toISOString().slice(0, 10);

export function DateField({
  locale,
  style,
  today = localToday(),
  label,
  value,
  onChange,
  minimum,
  fromToday,
  maximum,
  compact,
  required,
  onClear,
}: {
  locale?: string;
  style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
  today?: string;
  onClear?: () => void;
  fromToday?: boolean;
  minimum?: string;
  maximum?: string;
  compact?: boolean;
  required?: boolean;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const color = usePalette();
  const styles = useStyles();

  const labels = useLabels();
  const [open, setOpen] = useState(false);

  const [month, setMonth] = useState(() => parse(today));
  const year = month.getUTCFullYear();
  const monthIndex = month.getUTCMonth();
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const weekdays = Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(locale, {
      weekday: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(2026, 0, 4 + index))),
  );
  const dates = Array.from(
    { length: Math.ceil((firstWeekday + days) / 7) * 7 },
    (_, index) => index - firstWeekday + 1,
  );
  const nextMonth = new Date(Date.UTC(year, monthIndex + 1, 1));
  const previousDisabled =
    fromToday && format(new Date(Date.UTC(year, monthIndex, 0))) < today;
  const nextDisabled = !!maximum && format(nextMonth) > maximum;
  const close = () => setOpen(false);

  return (
    <View style={[styles.field, compact && styles.compact, style]}>
      {!compact && (
        <Text style={styles.label}>
          {label}
          {required ? " *" : ""}
        </Text>
      )}
      <View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ expanded: open }}
          accessibilityValue={{ text: value }}
          style={[
            styles.input,
            compact && styles.compactInput,
            onClear && value ? { paddingRight: 42 } : undefined,
          ]}
          onPress={() => {
            const chosen = parse(fromToday && value < today ? today : value);
            setMonth(Number.isFinite(chosen.getTime()) ? chosen : parse(today));
            setOpen(true);
          }}
        >
          <Text
            style={[styles.dayText, compact && styles.compactDate]}
            numberOfLines={compact ? 1 : undefined}
            adjustsFontSizeToFit={compact}
            minimumFontScale={0.8}
          >
            {compact && value
              ? new Intl.DateTimeFormat(locale, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(parse(value))
              : value
                ? new Intl.DateTimeFormat(locale, { timeZone: "UTC" }).format(
                    parse(value),
                  )
                : labels.selectDate}
          </Text>
          {!(onClear && value) && (
            <View style={compact && styles.compactIcon} pointerEvents="none">
              <CalendarDays size={19} color={color.green} />
            </View>
          )}
        </Pressable>
        {onClear && !!value && (
          <ClearButton label={labels.clear(label)} onPress={onClear} />
        )}
      </View>
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View style={styles.overlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityLabel={labels.close}
            onPress={close}
          />
          <View accessibilityViewIsModal style={styles.calendar}>
            <View style={styles.header}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={labels.previousMonth}
                disabled={previousDisabled}
                style={[styles.arrow, previousDisabled && styles.disabled]}
                onPress={() =>
                  setMonth(new Date(Date.UTC(year, monthIndex - 1, 1)))
                }
              >
                <ChevronLeft size={20} color={color.green} />
              </Pressable>
              <Text style={styles.title}>
                {new Intl.DateTimeFormat(locale, {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(month)}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={labels.nextMonth}
                disabled={nextDisabled}
                style={[styles.arrow, nextDisabled && styles.disabled]}
                onPress={() => setMonth(nextMonth)}
              >
                <ChevronRight size={20} color={color.green} />
              </Pressable>
            </View>
            <View style={styles.grid}>
              {weekdays.map((weekday, index) => (
                <View key={index} style={styles.cell}>
                  <Text style={styles.weekday}>{weekday}</Text>
                </View>
              ))}
              {dates.map((day) => {
                if (day < 1 || day > days)
                  return <View key={day} style={styles.cell} />;
                const iso = format(new Date(Date.UTC(year, monthIndex, day)));
                const disabled =
                  (!!fromToday && iso < today) ||
                  (!!minimum && iso < minimum) ||
                  (!!maximum && iso > maximum);
                return (
                  <Pressable
                    disabled={disabled}
                    key={day}
                    accessibilityRole="button"
                    accessibilityLabel={iso}
                    accessibilityState={{ disabled, selected: iso === value }}
                    style={[
                      styles.cell,
                      disabled && styles.disabled,
                      iso === value && styles.selected,
                      iso === today && styles.today,
                      iso === today && iso === value && styles.selectedToday,
                    ]}
                    onPress={() => {
                      onChange(iso);
                      close();
                    }}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        iso === value && styles.selectedText,
                      ]}
                    >
                      {day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Action label={labels.close} secondary onPress={close} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const useStyles = themedStyles((color, theme) =>
  StyleSheet.create({
    field: { gap: 6 },
    compact: { flex: 1, minWidth: 0 },
    // Reserve equal space on each side so the icon never shifts the date off center.
    compactInput: {
      borderWidth: 0,
      justifyContent: "center",
      paddingHorizontal: 26,
    },
    compactDate: {
      flex: 1,
      textAlign: "center",
      includeFontPadding: false,
      ...theme.typography.bold,
    },
    compactIcon: {
      position: "absolute",
      right: 2,
      top: 0,
      bottom: 0,
      justifyContent: "center",
    },
    label: { fontSize: 14, fontWeight: "600", color: color.ink },
    input: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: color.border,
      borderRadius: 9,
      backgroundColor: color.surface,
      paddingHorizontal: 12,
      minHeight: theme.sizes.compact,
    },
    overlay: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: color.overlay,
      padding: 15,
    },
    calendar: {
      width: "100%",
      maxWidth: 380,
      padding: 12,
      borderRadius: 19,
      backgroundColor: color.surface,
      gap: 9,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: { color: color.ink, fontWeight: "700", fontSize: 16 },
    arrow: {
      minWidth: 42,
      minHeight: 44,
      alignItems: "center",
      justifyContent: "center",
    },
    grid: { flexDirection: "row", flexWrap: "wrap" },
    disabled: { opacity: 0.35 },
    cell: {
      width: "14.28%",
      minHeight: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    dayText: { color: color.ink, fontSize: 15 },
    weekday: { color: color.muted, fontSize: 11, fontWeight: "700" },
    today: { borderWidth: 2, borderColor: color.green, borderRadius: 12 },
    selectedToday: { borderColor: color.navy },
    selected: { borderRadius: 12, backgroundColor: color.primaryFill },
    selectedText: { color: color.white, fontWeight: "800" },
  }),
);
